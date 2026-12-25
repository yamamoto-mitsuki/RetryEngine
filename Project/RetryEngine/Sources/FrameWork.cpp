#include "pch.h"
#include "FrameWork.h"
#include "Logger.h"


//=============================================================================
// 初期化
//=============================================================================
void FrameWork::Initialize() { 
    // D3Dリークチェック
	d3dResourceLeakChecker_ = std::make_unique<D3DResourceLeakChecker>();
     Logger::Initialize();

    dxCommon_ = std::make_unique<DirectXCommon>();
	 dxCommon_->Initialize();
    // ウィンドウを生成
    window_ = std::make_unique<Window>(windowWidth_, windowHeight_);
	window_->Initialize();

    Logger::Info("Initialized");
}


//=============================================================================
// ゲームループ
//=============================================================================
void FrameWork::Run() {
	// 初期化
	Initialize();

	// --- ループ ---
	while (true) {
        // OSからの終了
		if (!window_->ProcessMessage()) {
			break;
		}
		window_->Update();

		// 更新
		Update();

		// アプリケーションからの終了
		if (IsEndRequest()) {
			break;
		}

		// 描画
		Draw();
	}

	// 終了
	Finalize();
}


//=============================================================================
// 更新
//=============================================================================
void FrameWork::Update() {

}


//=============================================================================
// 描画
//=============================================================================
void FrameWork::Draw() {}


//=============================================================================
// 終了
//=============================================================================
void FrameWork::Finalize() { 
    // ロガー
	Logger::Finalize();
}