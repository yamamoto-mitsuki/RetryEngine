#pragma once
#include <memory>
#include "Window.h"
#include "DirectXCommon.h"
#include "D3DResourceLeakChecker.h"


//=============================================================================
// 1ウィンドウで行う動作
//=============================================================================
class FrameWork {
public:
    // ウィンドウサイズを指定
	FrameWork(int32_t width, int32_t height) : windowWidth_(width), windowHeight_(height) {}
	void Initialize();
	void Update();
	void Draw();
	void Finalize();
	void Run();

    void SetEndRequest() { isEndRequest_ = true; } // ループを終了する

private:
	bool IsEndRequest() const { return isEndRequest_; }

    std::unique_ptr<DirectXCommon> dxCommon_;
    std::unique_ptr<D3DResourceLeakChecker> d3dResourceLeakChecker_;
	std::unique_ptr<Window> window_ = nullptr; // ウィンドウ
	int32_t windowWidth_ = 1280; // ウィンドウの横幅
	int32_t windowHeight_ = 720; // ウィンドウの縦幅
    bool isEndRequest_ = false;
};