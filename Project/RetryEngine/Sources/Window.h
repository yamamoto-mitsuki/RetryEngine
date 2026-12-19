#pragma once
#define WIN32_LEAN_AND_MEAN
#include <Windows.h>

// ===== ウィンドウモード =====
enum class WindowMode {
	Windowed,   // ウィンドウ
	Borderless, // ボーダーレス
};


/// <summary>
/// 1つのウィンドウ
/// </summary>
class Window {
public: 
    Window(int32_t width, int32_t height) : clientWidth_(width), clientHeight_(height) {}
	~Window() = default;
	void Initialize();
	void Update();
	bool ProcessMessage(); // メッセージの受け取り

    // ===== セッター =====
	void SetWindowMode(WindowMode mode) { windowMode_ = mode; }     // ウィンドウモードを設定する
    

private:
	void CreateWNDCLASS();   // ウィンドウクラスを登録する
	void CreateClientArea(); // クライアント領域を作る
	void CreateShowWindow(); // ウィンドウを作る

    void ChangeWindowedToBorderless(); // ウィンドウ → ボーダーレス
	void ChangeBorderlessToWindow();   // ボーダーレス → ウィンドウ

    HWND hwnd_ = nullptr;
	int32_t clientWidth_ = 1280;
	int32_t clientHeight_ = 720;
	RECT rect_ = {0, 0, clientWidth_, clientHeight_};         // クライアント領域から計算したウィンドウの大きさ
	RECT windowedRect_ = {0, 0, clientWidth_, clientHeight_}; // 元に戻したときの位置と大きさ
	LPCWSTR windowClassName_ = L"RetryEngine";
	LPCWSTR windowTitle_ = L"RetryEngine";
	UINT windowStyle_ = WS_OVERLAPPEDWINDOW;
	WindowMode windowMode_ = WindowMode::Windowed;
	WindowMode perWindowMode_ = windowMode_;
};