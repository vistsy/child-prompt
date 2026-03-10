// 词库数据 - 儿童识字小报词汇库
const vocabularyData = {
  "scenes": {
    "超市": {
      "name": "超市",
      "characterHint": "收银员或顾客",
      "categories": {
        "core": [
          {"pinyin": "shōu yín yuán", "chinese": "收银员"},
          {"pinyin": "huò jià", "chinese": "货架"},
          {"pinyin": "tuī chē", "chinese": "推车"},
          {"pinyin": "shāng pǐn", "chinese": "商品"},
          {"pinyin": "shōu yín tái", "chinese": "收银台"}
        ],
        "items": [
          {"pinyin": "píng guǒ", "chinese": "苹果"},
          {"pinyin": "xiāng jiāo", "chinese": "香蕉"},
          {"pinyin": "niú nǎi", "chinese": "牛奶"},
          {"pinyin": "miàn bāo", "chinese": "面包"},
          {"pinyin": "guǒ zhī", "chinese": "果汁"},
          {"pinyin": "qiāo kè lì", "chinese": "巧克力"},
          {"pinyin": "yá gāo", "chinese": "牙膏"},
          {"pinyin": "xǐ fǎ shuǐ", "chinese": "洗发水"},
          {"pinyin": "wèi shēng zhǐ", "chinese": "卫生纸"}
        ],
        "environment": [
          {"pinyin": "chū kǒu", "chinese": "出口"},
          {"pinyin": "rù kǒu", "chinese": "入口"},
          {"pinyin": "dēng", "chinese": "灯"},
          {"pinyin": "qiáng", "chinese": "墙"},
          {"pinyin": "bāo zhuāng tái", "chinese": "包装台"},
          {"pinyin": "jià mian pái", "chinese": "价目牌"}
        ]
      }
    },
    "医院": {
      "name": "医院",
      "characterHint": "医生或护士",
      "categories": {
        "core": [
          {"pinyin": "yī shēng", "chinese": "医生"},
          {"pinyin": "hù shi", "chinese": "护士"},
          {"pinyin": "tīng zhēn qì", "chinese": "听诊器"},
          {"pinyin": "yào", "chinese": "药"},
          {"pinyin": "bìng fáng", "chinese": "病房"}
        ],
        "items": [
          {"pinyin": "guà hào", "chinese": "挂号"},
          {"pinyin": "zhēn duàn shū", "chinese": "诊断书"},
          {"pinyin": "wēn dù jì", "chinese": "温度计"},
          {"pinyin": "kǒu zhào", "chinese": "口罩"},
          {"pinyin": "yī yuán bái dà guà", "chinese": "医院白大褂"},
          {"pinyin": "yào píng", "chinese": "药瓶"},
          {"pinyin": "xiāo dú yè", "chinese": "消毒液"},
          {"pinyin": "mián qiú", "chinese": "棉球"}
        ],
        "environment": [
          {"pinyin": "zhěn suǒ", "chinese": "诊所"},
          {"pinyin": "yào fáng", "chinese": "药房"},
          {"pinyin": "zǒu láng", "chinese": "走廊"},
          {"pinyin": "dēng guāng", "chinese": "灯光"},
          {"pinyin": "yǐ zi", "chinese": "椅子"},
          {"pinyin": "chuāng", "chinese": "床"}
        ]
      }
    },
    "公园": {
      "name": "公园",
      "characterHint": "玩耍的小朋友",
      "categories": {
        "core": [
          {"pinyin": "huá tǐ", "chinese": "滑梯"},
          {"pinyin": "qiū qiān", "chinese": "秋千"},
          {"pinyin": "shù", "chinese": "树"},
          {"pinyin": "huā", "chinese": "花"},
          {"pinyin": "cǎo dì", "chinese": "草地"}
        ],
        "items": [
          {"pinyin": "cháng yǐ", "chinese": "长椅"},
          {"pinyin": "lā jī tǒng", "chinese": "垃圾桶"},
          {"pinyin": "lù dēng", "chinese": "路灯"},
          {"pinyin": "niǎo", "chinese": "鸟"},
          {"pinyin": "hú dié", "chinese": "蝴蝶"},
          {"pinyin": "fēng zheng", "chinese": "风筝"},
          {"pinyin": "qi qiú", "chinese": "气球"},
          {"pinyin": "wán jù", "chinese": "玩具"}
        ],
        "environment": [
          {"pinyin": "xiǎo lù", "chinese": "小路"},
          {"pinyin": "hé biān", "chinese": "河边"},
          {"pinyin": "shān", "chinese": "山"},
          {"pinyin": "tiān kōng", "chinese": "天空"},
          {"pinyin": "yún", "chinese": "云"},
          {"pinyin": "tài yáng", "chinese": "太阳"}
        ]
      }
    },
    "学校": {
      "name": "学校",
      "characterHint": "老师或学生",
      "categories": {
        "core": [
          {"pinyin": "lǎo shī", "chinese": "老师"},
          {"pinyin": "xué shēng", "chinese": "学生"},
          {"pinyin": "hēi bǎn", "chinese": "黑板"},
          {"pinyin": "kè zhuō", "chinese": "课桌"},
          {"pinyin": "shū bāo", "chinese": "书包"}
        ],
        "items": [
          {"pinyin": "shū běn", "chinese": "书本"},
          {"pinyin": "qiān bǐ", "chinese": "铅笔"},
          {"pinyin": "xiàng pí", "chinese": "橡皮"},
          {"pinyin": "chǐ zi", "chinese": "尺子"},
          {"pinyin": "bǐ ji běn", "chinese": "笔记本"},
          {"pinyin": "wén ju hé", "chinese": "文具盒"},
          {"pinyin": "tǐ yù", "chinese": "体育"}
        ],
        "environment": [
          {"pinyin": "jiào shì", "chinese": "教室"},
          {"pinyin": "cāo chǎng", "chinese": "操场"},
          {"pinyin": "tú shū guǎn", "chinese": "图书馆"},
          {"pinyin": "guó qí", "chinese": "国旗"},
          {"pinyin": "chuāng hu", "chinese": "窗户"},
          {"pinyin": "mén", "chinese": "门"}
        ]
      }
    },
    "动物园": {
      "name": "动物园",
      "characterHint": "饲养员",
      "categories": {
        "core": [
          {"pinyin": "xióng māo", "chinese": "熊猫"},
          {"pinyin": "lǎo hǔ", "chinese": "老虎"},
          {"pinyin": "hóu zi", "chinese": "猴子"},
          {"pinyin": "cháng jǐng lù", "chinese": "长颈鹿"},
          {"pinyin": "dà xiàng", "chinese": "大象"}
        ],
        "items": [
          {"pinyin": "shī zi", "chinese": "狮子"},
          {"pinyin": "kǎo lā", "chinese": "考拉"},
          {"pinyin": "tù zi", "chinese": "兔子"},
          {"pinyin": "sōng shǔ", "chinese": "松鼠"},
          {"pinyin": "niǎo", "chinese": "鸟"},
          {"pinyin": "lóng zi", "chinese": "笼子"},
          {"pinyin": "shuǐ chí", "chinese": "水池"}
        ],
        "environment": [
          {"pinyin": "dòng wù yuán", "chinese": "动物园"},
          {"pinyin": "lù pái", "chinese": "路牌"},
          {"pinyin": "qiáo", "chinese": "桥"},
          {"pinyin": "shù mù", "chinese": "树木"},
          {"pinyin": "cǎo dì", "chinese": "草地"},
          {"pinyin": "shān pō", "chinese": "山坡"}
        ]
      }
    },
    "交通": {
      "name": "交通",
      "characterHint": "交通警察",
      "categories": {
        "core": [
          {"pinyin": "qì chē", "chinese": "汽车"},
          {"pinyin": "gōng jiāo chē", "chinese": "公交车"},
          {"pinyin": "hóng lǜ dēng", "chinese": "红绿灯"},
          {"pinyin": "bān mǎ xiàn", "chinese": "斑马线"},
          {"pinyin": "jǐng chá", "chinese": "警察"}
        ],
        "items": [
          {"pinyin": "zì xíng chē", "chinese": "自行车"},
          {"pinyin": "diàn dòng chē", "chinese": "电动车"},
          {"pinyin": "chū zū chē", "chinese": "出租车"},
          {"pinyin": "dì tiě", "chinese": "地铁"},
          {"pinyin": "lù biāo", "chinese": "路标"},
          {"pinyin": "jiāo tōng biāo zhì", "chinese": "交通标志"}
        ],
        "environment": [
          {"pinyin": "mǎ lù", "chinese": "马路"},
          {"pinyin": "rén xíng dào", "chinese": "人行道"},
          {"pinyin": "tiān qiáo", "chinese": "天桥"},
          {"pinyin": "dòng", "chinese": "洞"},
          {"pinyin": "jiàn zhù", "chinese": "建筑"}
        ]
      }
    },
    "家庭": {
      "name": "家庭",
      "characterHint": "爸爸妈妈和孩子",
      "categories": {
        "core": [
          {"pinyin": "bà ba", "chinese": "爸爸"},
          {"pinyin": "mā ma", "chinese": "妈妈"},
          {"pinyin": "hái zi", "chinese": "孩子"},
          {"pinyin": "yé ye", "chinese": "爷爷"},
          {"pinyin": "nǎi nai", "chinese": "奶奶"}
        ],
        "items": [
          {"pinyin": "shū", "chinese": "书"},
          {"pinyin": "diàn shì", "chinese": "电视"},
          {"pinyin": "yǐ zi", "chinese": "椅子"},
          {"pinyin": "zhuō zi", "chinese": "桌子"},
          {"pinyin": "chuáng", "chinese": "床"},
          {"pinyin": "bēi zi", "chinese": "杯子"}
        ],
        "environment": [
          {"pinyin": "kè tīng", "chinese": "客厅"},
          {"pinyin": "wò shì", "chinese": "卧室"},
          {"pinyin": "chú fáng", "chinese": "厨房"},
          {"pinyin": "wèi shēng jiān", "chinese": "卫生间"},
          {"pinyin": "mén", "chinese": "门"}
        ]
      }
    },
    "餐厅": {
      "name": "餐厅",
      "characterHint": "服务员或厨师",
      "categories": {
        "core": [
          {"pinyin": "fú wù yuán", "chinese": "服务员"},
          {"pinyin": "chú shī", "chinese": "厨师"},
          {"pinyin": "cān zhuō", "chinese": "餐桌"},
          {"pinyin": "yǐ zi", "chinese": "椅子"},
          {"pinyin": "cài dān", "chinese": "菜单"}
        ],
        "items": [
          {"pinyin": "wǎn", "chinese": "碗"},
          {"pinyin": "kuài zi", "chinese": "筷子"},
          {"pinyin": "pán zi", "chinese": "盘子"},
          {"pinyin": "wān dòu", "chinese": "豌豆"},
          {"pinyin": "jī", "chinese": "鸡"},
          {"pinyin": "yú", "chinese": "鱼"}
        ],
        "environment": [
          {"pinyin": "cān tīng", "chinese": "餐厅"},
          {"pinyin": "chú fáng", "chinese": "厨房"},
          {"pinyin": "shǒu jīn", "chinese": "手巾"},
          {"pinyin": "dēng", "chinese": "灯"},
          {"pinyin": "qiáng", "chinese": "墙"}
        ]
      }
    },
    "图书馆": {
      "name": "图书馆",
      "characterHint": "图书管理员或读者",
      "categories": {
        "core": [
          {"pinyin": "shū jià", "chinese": "书架"},
          {"pinyin": "shū", "chinese": "书"},
          {"pinyin": "dú zhě", "chinese": "读者"},
          {"pinyin": "zhuō zi", "chinese": "桌子"},
          {"pinyin": "yǐ zi", "chinese": "椅子"}
        ],
        "items": [
          {"pinyin": "bǐ", "chinese": "笔"},
          {"pinyin": "bǐ jì běn", "chinese": "笔记本"},
          {"pinyin": "diàn nǎo", "chinese": "电脑"},
          {"pinyin": "shū qiān", "chinese": "书签"},
          {"pinyin": "bào zhǐ", "chinese": "报纸"}
        ],
        "environment": [
          {"pinyin": "tú shū guǎn", "chinese": "图书馆"},
          {"pinyin": "dú shì", "chinese": "阅览室"},
          {"pinyin": "chuāng hu", "chinese": "窗户"},
          {"pinyin": "dēng guāng", "chinese": "灯光"},
          {"pinyin": "qiáng bi", "chinese": "墙壁"}
        ]
      }
    },
    "水果店": {
      "name": "水果店",
      "characterHint": "店主或顾客",
      "categories": {
        "core": [
          {"pinyin": "shuǐ guǒ diàn", "chinese": "水果店"},
          {"pinyin": "diàn zhǔ", "chinese": "店主"},
          {"pinyin": "huò jià", "chinese": "货架"},
          {"pinyin": "chèng", "chinese": "秤"},
          {"pinyin": "lán zi", "chinese": "篮子"}
        ],
        "items": [
          {"pinyin": "píng guǒ", "chinese": "苹果"},
          {"pinyin": "xiāng jiāo", "chinese": "香蕉"},
          {"pinyin": "yā lí", "chinese": "鸭梨"},
          {"pinyin": "táo zi", "chinese": "桃子"},
          {"pinyin": "jú zi", "chinese": "橘子"},
          {"pinyin": "xī guā", "chinese": "西瓜"},
          {"pinyin": "pú tao", "chinese": "葡萄"}
        ],
        "environment": [
          {"pinyin": "diàn pù", "chinese": "店铺"},
          {"pinyin": "zhāo pai", "chinese": "招牌"},
          {"pinyin": "dēng", "chinese": "灯"},
          {"pinyin": "qiáng", "chinese": "墙"}
        ]
      }
    }
  }
};
