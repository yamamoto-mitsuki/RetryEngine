#pragma once
#include <string>

//=============================================================================
// 現在の日付・時間を取得
//=============================================================================
class DateTime {
public:
    struct Info {
		int year;
		int month;
		int day;
		int hour;
		int minute;
		int second;
    };

    struct StringInfo {
		std::string year;
		std::string month;
		std::string day;
		std::string hour;
		std::string minute;
		std::string second;
    };

    static Info GetInfo();
	static StringInfo GetStringInfo();
};