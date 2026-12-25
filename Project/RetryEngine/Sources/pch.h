#pragma once

#define WIN32_LEAN_AND_MEAN
#define NOMINMAX
#include <Windows.h>
#include <d3d12.h>
#include <dxgi1_6.h>
#include <wrl.h>
#include <dxgidebug.h>

#include <array>
#include <vector>
#include <algorithm>
#include <cstdint>
#include <cassert>
#include <format>
#include <string>
#include <string_view>
#include <map>
#include <unordered_map>
#include <memory>
#include <source_location>
#include <fstream>
#include <filesystem>
#include <chrono>

#include <Externals/spdlog/spdlog.h>
#include <Externals/spdlog/sinks/basic_file_sink.h>
#include <Externals/spdlog/sinks/msvc_sink.h>

#pragma comment(lib, "d3d12.lib")
#pragma comment(lib, "dxgi.lib")
#pragma comment(lib, "dxguid.lib")