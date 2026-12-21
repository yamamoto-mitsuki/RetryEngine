#include "pch.h"
#include "Logger.h"


//=============================================================================
// 初期化
//=============================================================================
void Logger::Initialize() { 
    // 出力先
    auto debugSink = std::make_shared<spdlog::sinks::msvc_sink_mt>(true); 
    auto fileSink = std::make_shared<spdlog::sinks::basic_file_sink_mt>("logs/test.log", true); // 引数にファイル名
	// 出力先をつなぐ
    std::vector<spdlog::sink_ptr> sinks{debugSink, fileSink};
    logger_ = std::make_shared<spdlog::logger>("RetryEngine", sinks.begin(), sinks.end());
    // logの1行目の見た目
	logger_->set_pattern("[%H:%M:%S.%e] [%l] %v"); // [12:34:56.789] [info] [FrameWork.cpp:15]
	logger_->set_level(spdlog::level::info);       // info以上を出す
	logger_->flush_on(spdlog::level::warn);        // warn以上はすぐにファイルに書く
    spdlog::set_default_logger(logger_);           // 使うlogger
	SPDLOG_INFO("Logger Initialize");
}


//=============================================================================
// 終了処理
//=============================================================================
void Logger::Finalize() {}