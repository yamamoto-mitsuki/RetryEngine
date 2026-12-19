#include "pch.h"
#include "Window.h"

namespace {
//=============================================================================
// ウィンドウプロシージャ
//=============================================================================
LRESULT CALLBACK WindowProc(HWND hwnd, UINT msg, WPARAM wparam, LPARAM lparam) {
	// ===== メッセージに応じてゲーム固有処理を行う =====
	switch (msg) {
	// ウィンドウが破棄されたとき
	case WM_DESTROY:
		PostQuitMessage(0);
		return 0;
	}

	return DefWindowProc(hwnd, msg, wparam, lparam);
}
} // namespace


//=============================================================================
// ウィンドウを作成
//=============================================================================
// ===== ウィンドウクラスを登録する =====
void Window::CreateWNDCLASS() {
	WNDCLASS wc{};
	wc.lpfnWndProc = WindowProc;                 // ウィンドウプロシージャ
	wc.lpszClassName = windowClassName_;         // ウィンドウクラス名
	wc.hInstance = GetModuleHandle(nullptr);     // インスタンスハンドル
	wc.hCursor = LoadCursor(nullptr, IDC_ARROW); // カーソル

	RegisterClass(&wc);
}

// ===== クライアント領域を作る =====
void Window::CreateClientArea() {
	rect_ = {0, 0, clientWidth_, clientHeight_};
	AdjustWindowRect(&rect_, windowStyle_, false);
}

// ===== ウィンドウを作る =====
void Window::CreateShowWindow() {
	hwnd_ = CreateWindow(
	    windowClassName_,         // ウィンドウクラス名
	    windowTitle_,             // タイトルバーの文字
	    windowStyle_,             // ウィンドウスタイル
	    CW_USEDEFAULT,            // 表示X座標（OSに任せる）
	    CW_USEDEFAULT,            // 表示Y座標（OSに任せる）
	    rect_.right - rect_.left, // ウィンドウ幅
	    rect_.bottom - rect_.top, // ウィンドウ高
	    nullptr,                  // 親ウィンドウハンドル
	    nullptr,                  // メニューハンドル
	    GetModuleHandle(nullptr), // 呼び出しアプリケーションのインスタンスハンドル
	    nullptr);                 // 追加パラメータ

	// ウィンドウを表示する
    #ifdef NORELEASE
	ShowWindow(hwnd_, SW_SHOWMAXIMIZED);
    #else
	ShowWindow(hwnd_, SW_SHOW);
    #endif
}


//=============================================================================
// 初期化
//=============================================================================
void Window::Initialize() {
    #if !defined(NORELEASE)
	windowStyle_ = windowStyle_ & ~(WS_THICKFRAME); // Releaseはサイズ変更禁止
    #endif
	CreateWNDCLASS();   // ウィンドウクラスを登録する
	CreateClientArea(); // クライアント領域を作る
	CreateShowWindow(); // ウィンドウを作る
}


void Window::Update() { 
    if (windowMode_ != perWindowMode_) {
		ChangeWindowedToBorderless();
		ChangeBorderlessToWindow();
    }
    perWindowMode_ = windowMode_;
}


//=============================================================================
// メッセージの受け取り
//=============================================================================
bool Window::ProcessMessage() {
	MSG msg{};
	// 溜まっているメッセージを処理
	while (PeekMessage(&msg, nullptr, 0, 0, PM_REMOVE)) {
		// WM_QUIT: PeekMessageで指定された終了メッセージ
		if (msg.message == WM_QUIT) {
			return false;
		}
		TranslateMessage(&msg);
		DispatchMessage(&msg);
	}
	return true;
}


//=============================================================================
// ウィンドウモード切り替え
//=============================================================================
// ===== ウィンドウ → ボーダーレス =====
void Window::ChangeWindowedToBorderless() { 
    if (windowMode_ == WindowMode::Borderless) {
        // 元に戻したときの位置と大きさ
		GetWindowRect(hwnd_, &windowedRect_);
        // タイトルバー、枠などを消す
        UINT borderlessStyle = windowStyle_ & ~(WS_CAPTION | WS_THICKFRAME | WS_MINIMIZEBOX | WS_MAXIMIZEBOX | WS_SYSMENU);
		SetWindowLongPtr(hwnd_, GWL_STYLE, borderlessStyle);
        // ウィンドウが今いるモニターの範囲を取得
		MONITORINFO monitorInfo{};
		monitorInfo.cbSize = sizeof(monitorInfo);
		GetMonitorInfo(MonitorFromWindow(hwnd_, MONITOR_DEFAULTTONEAREST), &monitorInfo);
		const RECT& monitor = monitorInfo.rcMonitor;
        // 配置する
		SetWindowPos(hwnd_,
            HWND_TOP, 
            monitor.left, // 左
            monitor.top,  // 上部
            monitor.right - monitor.left, // 幅
            monitor.bottom - monitor.top, // 高さ
            SWP_FRAMECHANGED | SWP_NOACTIVATE);
		ShowWindow(hwnd_, SW_SHOW);

        windowMode_ = WindowMode::Borderless;
    }
}

// ===== ボーダーレス → ウィンドウ =====
void Window::ChangeBorderlessToWindow() { 
    if (windowMode_ == WindowMode::Windowed) {
		// 元のスタイルに戻す
		SetWindowLongPtr(hwnd_, GWL_STYLE, windowStyle_);
		// 覚えておいた位置と大きさに戻す
		SetWindowPos(hwnd_, HWND_NOTOPMOST, windowedRect_.left, windowedRect_.top, windowedRect_.right - windowedRect_.left, windowedRect_.bottom - windowedRect_.top, SWP_FRAMECHANGED | SWP_NOACTIVATE);
		ShowWindow(hwnd_, SW_NORMAL);
    }
}