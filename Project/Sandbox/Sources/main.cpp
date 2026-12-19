#include "pch.h"
#include "FrameWork.h"

// Windowアプリでのエントリーポイント（main関数）
int WINAPI WinMain(_In_ HINSTANCE, _In_opt_ HINSTANCE, _In_ LPSTR, _In_ int) { 

    std::unique_ptr<FrameWork> frameWork = std::make_unique<FrameWork>(1280, 720);
	frameWork->Run();

  return 0;
}