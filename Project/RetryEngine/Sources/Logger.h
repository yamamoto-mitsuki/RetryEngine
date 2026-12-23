#pragma once
#include <memory>
#include <Externals/spdlog/spdlog.h>

// 前方宣言
namespace spdlog {
class logger;
}


//=============================================================================
// ロガー
//=============================================================================
class Logger {
public:
	Logger() = delete;
	static void Initialize();
	static void Finalize();

    static void Info(std::string_view message, std::source_location location = std::source_location::current());
	static void Warning(std::string_view message, std::source_location location = std::source_location::current());
	static void Error(std::string_view message, std::source_location location = std::source_location::current());

private:
	static inline std::shared_ptr<spdlog::logger> logger_ = nullptr;
};