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
	static Logger& Instance() { 
        static Logger instance;
		return instance;
    }
	Logger(const Logger&) = delete;
	Logger& operator=(const Logger&) = delete;

	~Logger() = default;
	void Initialize();
	void Update();
	void Finalize();

    void Info();
    void Warning();
    void Error();

private:
	Logger() = default;
	std::shared_ptr<spdlog::logger> logger_ = nullptr;
};