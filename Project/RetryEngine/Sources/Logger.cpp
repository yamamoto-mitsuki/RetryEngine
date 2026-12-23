#include "pch.h"
#include "Logger.h"
#include "DateTime.h"

namespace {
// Info・Warning・Errorの共通処理
void WriteLog(spdlog::logger* logger, spdlog::level::level_enum level, std::string_view message, 
    const std::source_location& location) {
	if (!logger) {
		return;
	}
	// C++標準の source_location → spdlog の source_loc に詰め替える
	spdlog::source_loc loc{location.file_name(), static_cast<int>(location.line()), location.function_name()};

	// 書式として解釈させず、文字列をそのまま出す
	logger->log(loc, level, spdlog::string_view_t(message.data(), message.size()));
}
} // namespace


//=============================================================================
// 初期化
//=============================================================================
void Logger::Initialize() { 
    // ファイルを現在時刻に
    DateTime::StringInfo now = DateTime::GetStringInfo();
	std::string fileName = std::format("logs/{}-{}-{}_{}-{}-{}.log", now.year, now.month, now.day, now.hour, now.minute, now.second);
    // 出力先
    auto debugSink = std::make_shared<spdlog::sinks::msvc_sink_mt>(true); 
    auto fileSink = std::make_shared<spdlog::sinks::basic_file_sink_mt>(fileName, true); // 引数にファイル名
	// 出力先をつなぐ
    std::vector<spdlog::sink_ptr> sinks{debugSink, fileSink};
    logger_ = std::make_shared<spdlog::logger>("RetryEngine", sinks.begin(), sinks.end());
    // logの1行目の見た目
	logger_->set_pattern("[%H:%M:%S.%e] [%l] [%s:%#] %v"); // [12:34:56.789] [info] [FrameWork.cpp:15]
	logger_->set_level(spdlog::level::info);       // info以上を出す
	logger_->flush_on(spdlog::level::warn);        // warn以上はすぐにファイルに書く

	Info("Initialized");
}


//=============================================================================
// 終了処理
//=============================================================================
void Logger::Finalize() { 
    Info("Finalized");
	logger_->flush();
	logger_.reset();
}


//=============================================================================
// Info・Warning・エラー
//=============================================================================
// ===== Info =====
void Logger::Info(std::string_view message, std::source_location location) { WriteLog(logger_.get(), spdlog::level::info, message, location); }

// ===== Warning
void Logger::Warning(std::string_view message, std::source_location location) { WriteLog(logger_.get(), spdlog::level::warn, message, location); }

// ===== Error =====
void Logger::Error(std::string_view message, std::source_location location) { WriteLog(logger_.get(), spdlog::level::err, message, location); }