#include "pch.h"
#include "DirectXCommon.h"
#include "Logger.h"
#include "ConvertString.h"

using namespace Microsoft::WRL;


//=============================================================================
// 初期化
//=============================================================================
void DirectXCommon::Initialize() {
    // --- DXGIファクトリーの生成 ---
	ComPtr<IDXGIFactory7> dxgiFactory;
	HRESULT hr = CreateDXGIFactory(IID_PPV_ARGS(dxgiFactory.GetAddressOf()));
	assert(SUCCEEDED(hr));
    // --- アダプタを見つける ---
	ComPtr<IDXGIAdapter4> useAdapter = nullptr;
	for (UINT i = 0; dxgiFactory->EnumAdapterByGpuPreference(i, DXGI_GPU_PREFERENCE_HIGH_PERFORMANCE, 
        IID_PPV_ARGS(useAdapter.GetAddressOf())) != DXGI_ERROR_NOT_FOUND; ++i) {
		DXGI_ADAPTER_DESC3 adapterDesc{};
		hr = useAdapter->GetDesc3(&adapterDesc);
		assert(SUCCEEDED(hr));
		// ソフトウェアアダプタでなければ採用
		if (!(adapterDesc.Flags & DXGI_ADAPTER_FLAG3_SOFTWARE)) {
			Logger::Info(ConvertString(std::format(L"Use Adapter: {}", adapterDesc.Description)));
			break;
        }
		useAdapter = nullptr;
    }
	assert(useAdapter != nullptr);
    // --- Deviceの生成 ---
	ComPtr<ID3D12Device> device = nullptr;
	D3D_FEATURE_LEVEL featureLevels[] = {D3D_FEATURE_LEVEL_12_2, D3D_FEATURE_LEVEL_12_1, D3D_FEATURE_LEVEL_12_0};
	const std::string_view featureLevelStrings[] = {"12.2", "12.1", "12.0"};
	for (size_t i = 0; i < _countof(featureLevels); ++i) {
		hr = D3D12CreateDevice(useAdapter.Get(), featureLevels[i], IID_PPV_ARGS(device.GetAddressOf()));
		if (SUCCEEDED(hr)) {
			Logger::Info(std::format("FeatureLevel: {}", featureLevelStrings[i]));
            break;
        }
    }
	assert(device != nullptr);
	Logger::Info("Create D3D12Device");
}


//=============================================================================
// 終了
//=============================================================================
void DirectXCommon::Finalize() {}


//=============================================================================
// 更新
//=============================================================================
void DirectXCommon::Update() {

}