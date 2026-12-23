#include "pch.h"
#include "DateTime.h"

DateTime::Info DateTime::GetInfo() { 
	// 現在時刻
	std::chrono::system_clock::time_point now = std::chrono::system_clock::now();
	// コンマ秒を削った現在時刻
	std::chrono::time_point<std::chrono::system_clock, std::chrono::seconds> nowSeconds = 
        std::chrono::time_point_cast<std::chrono::seconds>(now);
    // PCの設定時間に変換
	std::chrono::zoned_time localTime{std::chrono::current_zone(), nowSeconds};
    // 時刻とタイムゾーンから時刻のみを取る
	std::chrono::local_seconds localSeconds = localTime.get_local_time(); 
    // 日単位に切り捨てる（202X-01-01 00:00:00）
	std::chrono::local_days today = std::chrono::floor<std::chrono::days>(localSeconds);
    // 年・月・日に分解する
	std::chrono::year_month_day date{today};
    // 時・分・秒に分解
	std::chrono::hh_mm_ss<std::chrono::seconds> time{localSeconds - today};

	Info info;
	info.year = static_cast<int>(date.year());
	info.month = static_cast<int>(static_cast<unsigned>(date.month()));
	info.day = static_cast<int>(static_cast<unsigned>(date.day()));
	info.hour = time.hours().count();
	info.minute = time.minutes().count();
	info.second = static_cast<int>(time.seconds().count());

    return info;
}

DateTime::StringInfo DateTime::GetStringInfo() {
	Info info = GetInfo();
	StringInfo stringInfo;
	stringInfo.year = std::format("{:04}", info.year);
	stringInfo.month = std::format("{:02}", info.month);
	stringInfo.day = std::format("{:02}", info.day);
	stringInfo.hour = std::format("{:02}", info.hour);
	stringInfo.minute = std::format("{:02}", info.minute);
	stringInfo.second = std::format("{:02}", info.second);

    return stringInfo;
}