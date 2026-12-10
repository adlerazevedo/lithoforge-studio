'use strict';
const LITHO_GLOBAL_GUIDES={
  "zh": {
    "labels": [
      "插图入门指南",
      "本指南为本地语言的简明版，涵盖12章。完整技术手册（64图、详细参数）目前为英语或葡萄牙语。",
      "完整英文手册",
      "完整葡语手册",
      "返回工作区",
      "打印 / 保存 PDF",
      "目录",
      "图"
    ],
    "chapters": [
      {
        "id": "inicio",
        "title": "首个透光浮雕",
        "passages": [
          {
            "id": "physics",
            "text": "透光浮雕通过厚度控制背光：薄处更亮，厚处更暗。材料、光源与打印质量会影响结果。"
          },
          {
            "id": "pipeline",
            "text": "导入照片，选择单色模式，调整构图与滤波，生成模型并导出 STL；在切片软件检查尺寸与方向。"
          },
          {
            "id": "starter",
            "text": "初次测试可使用100×100 mm矩形，图像厚度0.8–3.2 mm，边框宽3 mm、厚4 mm；先打印小样。"
          }
        ]
      },
      {
        "id": "interface",
        "title": "工作区与隐私",
        "passages": [
          {
            "id": "layout",
            "text": "左侧设置、中央查看器、右侧制造与导出。使用帮助重新打开欢迎窗口。"
          },
          {
            "id": "privacy",
            "text": "照片在本地处理；JSON 项目包含照片，请勿未经许可分享。切换语言会重新加载，请先保存。"
          }
        ]
      },
      {
        "id": "imagem",
        "title": "图像与构图",
        "passages": [
          {
            "id": "rotate",
            "text": "最多导入四张照片。旋转90°或水平镜像，检查方向。"
          },
          {
            "id": "fit-fill",
            "text": "填充会裁剪超出部分；使用缩放和偏移调整主体位置。"
          },
          {
            "id": "fit-contain",
            "text": "完整保留可避免裁剪，但可能出现留白。亮度、对比度和伽马用于调节色调，原始文件不变。"
          }
        ]
      },
      {
        "id": "filtros",
        "title": "滤波与尖峰",
        "passages": [
          {
            "id": "filter-portrait",
            "text": "从人像去尖峰预设开始。原图与处理后图的对比可判断细节是否被过度平滑。"
          },
          {
            "id": "filter-median",
            "text": "中值滤波3×3抑制局部孤立噪声；双边滤波考虑邻点亮度差，高斯滤波用于平滑。锐化可能放大噪声。"
          },
          {
            "id": "filter-section",
            "text": "厚度滤波在边框之前执行。可尝试将轴向梯度从4降至3或2 mm/mm；检查切片结果。限制不保证曲面或边框最终坡度。"
          }
        ]
      },
      {
        "id": "modelo",
        "title": "建模与形状",
        "passages": [
          {
            "id": "shape-rect",
            "text": "12种形状包括矩形、圆/椭圆、心形、六边形、八边形、封闭球、圆弧、圆柱、球面带、花瓶、钟形和南瓜形。"
          },
          {
            "id": "frame-cut",
            "text": "最小厚度必须小于最大厚度；边框宽度和厚度可独立调整。封闭球无 LED 开口。"
          },
          {
            "id": "adaptive-grid",
            "text": "矩形可用均匀或自适应三角剖分，最小独立步长0.04 mm。较小步长增加三角形；自适应减少平缓区网格。其他形状有不同限制。"
          }
        ]
      },
      {
        "id": "projetos",
        "title": "CMYK、灯罩与配件",
        "passages": [
          {
            "id": "cmyk-explode",
            "text": "实验 CMYK 包含白色扩散层及四个相邻色体积。导出3MF或ZIP并在切片软件保持原坐标，分配耗材。未验证颜色校准与通用 AMS 兼容。"
          },
          {
            "id": "lamp-explode",
            "text": "灯罩由四个面板、底座和盖组成。单面可导出 HD STL；整套使用预览分辨率。测试间隙并使用低热 LED。"
          },
          {
            "id": "acc-stand",
            "text": "配件包括桌面支架、开放边框、带槽底座/盖和封闭吊环。依据零件尺寸调整间隙，先打印试样。"
          }
        ]
      },
      {
        "id": "optica",
        "title": "光学校准",
        "passages": [
          {
            "id": "coupons",
            "text": "生成2–20个递增厚度试片，使用相同材料和打印条件。"
          },
          {
            "id": "measurement",
            "text": "在固定光源与距离下测量 I₀ 和 I，输入厚度(mm)与透射率(%)，例如0.8;52。拟合 Beer–Lambert 曲线并保存 JSON 光学配置；此例并非实测。"
          }
        ]
      },
      {
        "id": "impressao",
        "title": "打印与 K1",
        "passages": [
          {
            "id": "orientation",
            "text": "平面件竖直打印时 Z 对应照片高度，平放时 Z 对应厚度。在切片软件检查方向与稳定性。"
          },
          {
            "id": "layer",
            "text": "K1参考空间220×220×250 mm。0.08与0.04 mm层高是实验设置，非厂家保证。使用40×30 mm试片比较0.04/0.08/0.12 mm，在切片软件设定层高。"
          }
        ]
      },
      {
        "id": "visual",
        "title": "查看与检查",
        "passages": [
          {
            "id": "filter-thickness",
            "text": "查看器提供3D、光照、原图、色彩调整、对比、色调、厚度和梯度。厚度图蓝薄红厚；光照模拟近似。"
          },
          {
            "id": "closed-open",
            "text": "预览检查开放边、非流形、方向、退化及体积；自相交检查有限。最终 HD 网格仍需切片验证。"
          }
        ]
      },
      {
        "id": "exportacao",
        "title": "导出与限制",
        "passages": [
          {
            "id": "formats",
            "text": "STL用于单色几何；矩形3MF压缩版最多200万面。OBJ/ZIP使用预览网格，PNG为图像，JSON为项目或光学配置。"
          },
          {
            "id": "size-graph",
            "text": "100×100 mm矩形采用0.04×0.04 mm均匀步长约1253万三角形、626.5 MB。超过450 MB需兼容浏览器直接写盘；1 GB以上仍未全面验证。"
          }
        ]
      },
      {
        "id": "problemas",
        "title": "故障排查",
        "passages": [
          {
            "id": "spike-diagnosis",
            "text": "尖峰过多：降低锐化与对比度，使用中值、去尖峰及梯度限制。若细节不足，减少平滑。超厚尖峰需检查几何。"
          },
          {
            "id": "fit-diagnosis",
            "text": "文件过大时增大采样步长或使用自适应。配合不佳时打印试件并调整单侧间隙。报告问题时勿上传私人照片。"
          }
        ]
      },
      {
        "id": "estado",
        "title": "验证与支持",
        "passages": [
          {
            "id": "validation",
            "text": "代码、浏览器、切片软件和实物打印是不同验证阶段。CMYK、封闭球及超高分辨率仍有实验限制。"
          },
          {
            "id": "support-flow",
            "text": "软件免费，支持完全自愿。巴西 Pix 已配置；国际支付方式需开通官方链接。"
          }
        ]
      }
    ]
  },
  "ja": {
    "labels": [
      "イラスト付き入門ガイド",
      "このガイドは12章の簡易翻訳版です。64図と詳細パラメーターの完全版は英語・ポルトガル語で提供します。",
      "完全版（英語）",
      "完全版（ポルトガル語）",
      "スタジオへ戻る",
      "印刷 / PDF保存",
      "目次",
      "図"
    ],
    "chapters": [
      {
        "id": "inicio",
        "title": "初めてのリトファン",
        "passages": [
          {
            "id": "physics",
            "text": "リトファンは厚さで透過光を調整します。薄い部分は明るく、厚い部分は暗くなります。材料・光源・印刷品質も影響します。"
          },
          {
            "id": "pipeline",
            "text": "写真を読み込み、モノクロを選び、構図とフィルターを調整してモデルを生成しSTLを出力。スライサーで寸法と向きを確認します。"
          },
          {
            "id": "starter",
            "text": "初回は100×100 mmの長方形、画像厚0.8–3.2 mm、枠幅3 mm・厚4 mmを試せます。まず小さな試験片を印刷します。"
          }
        ]
      },
      {
        "id": "interface",
        "title": "作業領域とプライバシー",
        "passages": [
          {
            "id": "layout",
            "text": "左に設定、中央にビューア、右に製造・出力。ヘルプで歓迎画面を再表示できます。"
          },
          {
            "id": "privacy",
            "text": "写真は端末内で処理します。JSONに写真が含まれるため無断共有しないでください。言語変更前に保存してください。"
          }
        ]
      },
      {
        "id": "imagem",
        "title": "画像と構図",
        "passages": [
          {
            "id": "rotate",
            "text": "最大4枚の写真を読み込み、90°回転や左右反転で向きを確認。"
          },
          {
            "id": "fit-fill",
            "text": "埋める設定は余分を切り取ります。ズームとオフセットで被写体を配置します。"
          },
          {
            "id": "fit-contain",
            "text": "全体を収める設定は切り取らず余白が出る場合があります。明るさ・コントラスト・ガンマを調整しても原本は不変です。"
          }
        ]
      },
      {
        "id": "filtros",
        "title": "フィルターとスパイク",
        "passages": [
          {
            "id": "filter-portrait",
            "text": "人物・スパイク除去から開始し、処理前後で細部が過度に平滑化されていないか確認。"
          },
          {
            "id": "filter-median",
            "text": "メディアン3×3は孤立ノイズを抑制。バイラテラルは輝度差を考慮し、ガウスは平滑化します。シャープ化はノイズを増幅する場合があります。"
          },
          {
            "id": "filter-section",
            "text": "厚さフィルターは枠の前に適用。軸方向勾配を4から3または2 mm/mmへ下げ、スライサーで確認。曲面や枠の最終勾配は保証しません。"
          }
        ]
      },
      {
        "id": "modelo",
        "title": "モデルと形状",
        "passages": [
          {
            "id": "shape-rect",
            "text": "12形状：長方形、円/楕円、ハート、六角形、八角形、閉球、円弧、円筒、球面帯、花瓶、ベル、カボチャ。"
          },
          {
            "id": "frame-cut",
            "text": "最小厚さは最大厚さ未満。枠幅と厚さは独立に設定できます。閉球にはLED開口がありません。"
          },
          {
            "id": "adaptive-grid",
            "text": "長方形は均一/適応分割、最小独立間隔0.04 mm。間隔を小さくすると三角形が増え、適応分割は平坦部を簡略化します。他形状は制限が異なります。"
          }
        ]
      },
      {
        "id": "projetos",
        "title": "CMYK・ランプ・付属品",
        "passages": [
          {
            "id": "cmyk-explode",
            "text": "実験CMYKは白色拡散体と4色の連続体積。3MF/ZIPで出力し座標を維持してフィラメントを割り当てます。色校正・AMS互換性は未検証。"
          },
          {
            "id": "lamp-explode",
            "text": "ランプは4パネル、底板、蓋。個別パネルはHD STL、全体はプレビュー解像度で出力。隙間を試験し低発熱LEDを使用。"
          },
          {
            "id": "acc-stand",
            "text": "アクセサリーは卓上スタンド、開いた枠、溝付き底板/蓋、閉じたアイレット。寸法に合わせて隙間を調整し試験印刷。"
          }
        ]
      },
      {
        "id": "optica",
        "title": "光学校正",
        "passages": [
          {
            "id": "coupons",
            "text": "厚さ順の2〜20個の試験片を同じ材料と印刷条件で作成。"
          },
          {
            "id": "measurement",
            "text": "一定の光源と距離でI₀・Iを測定。厚さ(mm);透過率(%)を入力（例0.8;52）。Beer–Lambert曲線を近似してJSON保存。例は実測ではありません。"
          }
        ]
      },
      {
        "id": "impressao",
        "title": "印刷とK1",
        "passages": [
          {
            "id": "orientation",
            "text": "平板の縦置きはZが写真の高さ、平置きは厚さです。スライサーで向きと安定性を確認。"
          },
          {
            "id": "layer",
            "text": "K1基準造形範囲220×220×250 mm。0.08・0.04 mmは実験設定でメーカー保証ではありません。40×30 mm試験片で0.04/0.08/0.12 mmを比較しスライサーで設定。"
          }
        ]
      },
      {
        "id": "visual",
        "title": "表示と監査",
        "passages": [
          {
            "id": "filter-thickness",
            "text": "3D、光、元画像、色調整、比較、階調、厚さ、勾配を切り替えます。厚さは青が薄く赤が厚い。光シミュレーションは近似。"
          },
          {
            "id": "closed-open",
            "text": "プレビューは開放辺、非多様体、向き、退化、体積を確認。自己交差検査は限定的。最終HDメッシュはスライサーで検証。"
          }
        ]
      },
      {
        "id": "exportacao",
        "title": "出力と制限",
        "passages": [
          {
            "id": "formats",
            "text": "STLは単色形状。長方形圧縮3MFは最大200万面。OBJ/ZIPはプレビューメッシュ、PNGは画像、JSONはプロジェクトまたは光学設定。"
          },
          {
            "id": "size-graph",
            "text": "100×100 mmの均一0.04×0.04 mmで約1253万三角形、626.5 MB。450 MB超は対応ブラウザーで直接保存。1 GB超は未完全検証。"
          }
        ]
      },
      {
        "id": "problemas",
        "title": "トラブル対応",
        "passages": [
          {
            "id": "spike-diagnosis",
            "text": "スパイクが多い場合はシャープ化とコントラストを下げ、メディアン・スパイク除去・勾配制限。細部不足は平滑化を弱め、厚さ超過は形状確認。"
          },
          {
            "id": "fit-diagnosis",
            "text": "ファイルが大きすぎる場合は間隔を増やすか適応分割。嵌合不良は試験片で片側隙間を調整。問題報告に私的写真を載せないでください。"
          }
        ]
      },
      {
        "id": "estado",
        "title": "検証と支援",
        "passages": [
          {
            "id": "validation",
            "text": "コード、ブラウザー、スライサー、実印刷は別々の検証段階です。CMYK、閉球、超高精細は実験的な制限があります。"
          },
          {
            "id": "support-flow",
            "text": "ソフトは無料、支援は任意。ブラジルPixは設定済み、国際決済には公式リンクの有効化が必要。"
          }
        ]
      }
    ]
  },
  "hi": {
    "labels": [
      "सचित्र आरंभिक मार्गदर्शिका",
      "यह 12 अध्यायों का स्थानीय भाषा में संक्षिप्त संस्करण है। 64 चित्रों और विस्तृत पैरामीटर वाला पूर्ण मैनुअल अभी अंग्रेज़ी व पुर्तगाली में है।",
      "पूरा अंग्रेज़ी मैनुअल",
      "पूरा पुर्तगाली मैनुअल",
      "स्टूडियो लौटें",
      "प्रिंट / PDF सहेजें",
      "विषय सूची",
      "चित्र"
    ],
    "chapters": [
      {
        "id": "inicio",
        "title": "पहला लिथोफेन",
        "passages": [
          {
            "id": "physics",
            "text": "लिथोफेन में मोटाई प्रकाश नियंत्रित करती है: पतले भाग अधिक उजले, मोटे भाग गहरे होते हैं। सामग्री, प्रकाश और प्रिंट गुणवत्ता भी प्रभाव डालते हैं।"
          },
          {
            "id": "pipeline",
            "text": "फ़ोटो आयात करें, एकरंगी मोड चुनें, फ़्रेमिंग व फ़िल्टर समायोजित करें, मॉडल बनाएँ और STL निर्यात करें; स्लाइसर में आयाम व दिशा जाँचें।"
          },
          {
            "id": "starter",
            "text": "आरंभ में 100×100 mm आयत, 0.8–3.2 mm मोटाई, 3 mm चौड़ा और 4 mm मोटा फ़्रेम आज़माएँ। पहले छोटा नमूना प्रिंट करें।"
          }
        ]
      },
      {
        "id": "interface",
        "title": "कार्यस्थल और गोपनीयता",
        "passages": [
          {
            "id": "layout",
            "text": "बाएँ सेटिंग्स, बीच में व्यूअर, दाएँ निर्माण व निर्यात। सहायता से स्वागत विंडो खोलें।"
          },
          {
            "id": "privacy",
            "text": "फ़ोटो स्थानीय रूप से संसाधित हैं; JSON में फ़ोटो शामिल हैं, अनुमति बिना साझा न करें। भाषा बदलने से पहले सहेजें।"
          }
        ]
      },
      {
        "id": "imagem",
        "title": "छवि और फ़्रेमिंग",
        "passages": [
          {
            "id": "rotate",
            "text": "अधिकतम चार फ़ोटो आयात करें। 90° घुमाएँ या क्षैतिज मिरर करें और दिशा जाँचें।"
          },
          {
            "id": "fit-fill",
            "text": "भरें विकल्प अतिरिक्त हिस्सा काटता है; ज़ूम व ऑफ़सेट से विषय की स्थिति बदलें।"
          },
          {
            "id": "fit-contain",
            "text": "पूरा रखें क्रॉप नहीं करता, पर खाली पट्टियाँ आ सकती हैं। चमक, कॉन्ट्रास्ट और गामा बदलें; मूल फ़ाइल नहीं बदलती।"
          }
        ]
      },
      {
        "id": "filtros",
        "title": "फ़िल्टर और स्पाइक",
        "passages": [
          {
            "id": "filter-portrait",
            "text": "पोर्ट्रेट स्पाइक-हटाएँ से शुरू करें। पहले/बाद में देखकर जाँचें कि विवरण बहुत अधिक स्मूथ न हों।"
          },
          {
            "id": "filter-median",
            "text": "मीडियन 3×3 अलग शोर घटाता है; बाइलेटरल पड़ोसी दीप्ति का अंतर देखता है और गॉसियन स्मूथ करता है। शार्पनिंग शोर बढ़ा सकती है।"
          },
          {
            "id": "filter-section",
            "text": "मोटाई फ़िल्टर फ़्रेम से पहले लगते हैं। अक्षीय ग्रेडिएंट 4 से 3 या 2 mm/mm करके स्लाइसर में जाँचें; यह वक्र या फ़्रेम की अंतिम ढलान की गारंटी नहीं है।"
          }
        ]
      },
      {
        "id": "modelo",
        "title": "मॉडल और आकार",
        "passages": [
          {
            "id": "shape-rect",
            "text": "12 आकार: आयत, वृत्त/दीर्घवृत्त, हृदय, षट्भुज, अष्टभुज, बंद गोला, चाप, बेलन, गोलीय पट्टी, फूलदान, घंटी और कद्दू।"
          },
          {
            "id": "frame-cut",
            "text": "न्यूनतम मोटाई अधिकतम से कम हो। फ़्रेम की चौड़ाई व मोटाई स्वतंत्र हैं। बंद गोले में LED छिद्र नहीं है।"
          },
          {
            "id": "adaptive-grid",
            "text": "आयत में समान/अनुकूली त्रिभुजीकरण और न्यूनतम स्वतंत्र अंतर 0.04 mm है। छोटा अंतर त्रिभुज बढ़ाता है, अनुकूली समतल भाग घटाता है। अन्य आकारों की सीमाएँ अलग हैं।"
          }
        ]
      },
      {
        "id": "projetos",
        "title": "CMYK, लैंप और सहायक",
        "passages": [
          {
            "id": "cmyk-explode",
            "text": "प्रयोगात्मक CMYK में सफ़ेद डिफ्यूज़र व चार जुड़े रंग आयतन हैं। 3MF/ZIP निर्यात करें, स्थान बनाए रखें और फ़िलामेंट सौंपें। रंग अंशांकन व सार्वभौमिक AMS संगतता अप्रमाणित हैं।"
          },
          {
            "id": "lamp-explode",
            "text": "लैंप में चार पैनल, आधार और ढक्कन हैं। एक पैनल HD STL में, पूरा किट पूर्वावलोकन रिज़ॉल्यूशन में निर्यात होता है। फिट जाँचें और कम गर्मी वाला LED लें।"
          },
          {
            "id": "acc-stand",
            "text": "सहायक: टेबल स्टैंड, खुला फ़्रेम, चैनल आधार/ढक्कन, बंद छल्ला। भाग के आयाम अनुसार क्लीयरेंस रखें और नमूना प्रिंट करें।"
          }
        ]
      },
      {
        "id": "optica",
        "title": "प्रकाशीय अंशांकन",
        "passages": [
          {
            "id": "coupons",
            "text": "2–20 बढ़ती मोटाई के नमूने समान सामग्री व प्रिंट परिस्थितियों में बनाएँ।"
          },
          {
            "id": "measurement",
            "text": "स्थिर प्रकाश व दूरी पर I₀ और I मापें। मोटाई(mm); संचरण(%) जैसे 0.8;52 दर्ज करें। Beer–Lambert फ़िट करके JSON प्रोफ़ाइल सहेजें; उदाहरण वास्तविक माप नहीं है।"
          }
        ]
      },
      {
        "id": "impressao",
        "title": "प्रिंटिंग और K1",
        "passages": [
          {
            "id": "orientation",
            "text": "खड़ी सपाट वस्तु में Z फ़ोटो ऊँचाई है, लेटी में मोटाई। स्लाइसर में दिशा और स्थिरता जाँचें।"
          },
          {
            "id": "layer",
            "text": "K1 संदर्भ 220×220×250 mm। 0.08 व 0.04 mm प्रयोगात्मक हैं, निर्माता की गारंटी नहीं। 40×30 mm नमूनों में 0.04/0.08/0.12 mm तुलना करें; स्लाइसर में परत सेट करें।"
          }
        ]
      },
      {
        "id": "visual",
        "title": "व्यूअर और जाँच",
        "passages": [
          {
            "id": "filter-thickness",
            "text": "व्यूअर में 3D, प्रकाश, मूल, समायोजित रंग, तुलना, टोन, मोटाई व ग्रेडिएंट हैं। मोटाई में नीला पतला, लाल मोटा; प्रकाश अनुमानित है।"
          },
          {
            "id": "closed-open",
            "text": "पूर्वावलोकन खुली धार, नॉन-मैनिफ़ोल्ड, दिशा, अपकर्ष और आयतन जाँचता है; स्व-प्रतिच्छेदन सीमित है। अंतिम HD मेश स्लाइसर में जाँचें।"
          }
        ]
      },
      {
        "id": "exportacao",
        "title": "निर्यात और सीमाएँ",
        "passages": [
          {
            "id": "formats",
            "text": "STL एकरंगी ज्यामिति; आयत का संपीड़ित 3MF अधिकतम 20 लाख फेस। OBJ/ZIP पूर्वावलोकन, PNG छवि, JSON प्रोजेक्ट या प्रकाशीय प्रोफ़ाइल है।"
          },
          {
            "id": "size-graph",
            "text": "100×100 mm आयत, 0.04×0.04 mm समान अंतर: लगभग 1.253 करोड़ त्रिभुज, 626.5 MB। 450 MB से अधिक हेतु संगत ब्राउज़र में सीधे डिस्क; 1 GB से अधिक पूरी तरह सत्यापित नहीं।"
          }
        ]
      },
      {
        "id": "problemas",
        "title": "समस्या समाधान",
        "passages": [
          {
            "id": "spike-diagnosis",
            "text": "स्पाइक अधिक हों तो शार्पनिंग/कॉन्ट्रास्ट घटाएँ, मीडियन, एंटी-स्पाइक व ग्रेडिएंट उपयोग करें। विवरण कम हों तो स्मूथिंग घटाएँ; सीमा से अधिक मोटाई पर ज्यामिति जाँचें।"
          },
          {
            "id": "fit-diagnosis",
            "text": "फ़ाइल बड़ी हो तो अंतर बढ़ाएँ या अनुकूली चुनें। फिट खराब हो तो नमूना प्रिंट कर प्रति तरफ़ क्लीयरेंस बदलें। समस्या रिपोर्ट में निजी फ़ोटो न दें।"
          }
        ]
      },
      {
        "id": "estado",
        "title": "सत्यापन और समर्थन",
        "passages": [
          {
            "id": "validation",
            "text": "कोड, ब्राउज़र, स्लाइसर और वास्तविक प्रिंट अलग सत्यापन चरण हैं। CMYK, बंद गोला और अत्यधिक रिज़ॉल्यूशन की प्रयोगात्मक सीमाएँ हैं।"
          },
          {
            "id": "support-flow",
            "text": "सॉफ़्टवेयर मुफ़्त है, समर्थन स्वैच्छिक। ब्राज़ील Pix सेट है; अंतरराष्ट्रीय भुगतान हेतु आधिकारिक लिंक सक्रिय होने चाहिए।"
          }
        ]
      }
    ]
  },
  "de": {
    "labels": [
      "Illustrierter Einstiegsleitfaden",
      "Diese lokalisierte Kurzfassung umfasst 12 Kapitel. Das vollständige technische Handbuch mit 64 Abbildungen und detaillierten Parametern ist derzeit auf Englisch und Portugiesisch verfügbar.",
      "Vollständiges Handbuch (Englisch)",
      "Vollständiges Handbuch (Portugiesisch)",
      "Zurück zum Studio",
      "Drucken / PDF speichern",
      "Inhalt",
      "Abb."
    ],
    "chapters": [
      {
        "id": "inicio",
        "title": "Erste Lithophanie",
        "passages": [
          {
            "id": "physics",
            "text": "Lithophanien steuern das Durchlicht über die Dicke: dünne Bereiche sind heller, dicke dunkler. Material, Lichtquelle und Druckqualität beeinflussen das Ergebnis."
          },
          {
            "id": "pipeline",
            "text": "Foto importieren, Monochrom wählen, Ausschnitt und Filter einstellen, Modell erzeugen und STL exportieren. Maße und Orientierung im Slicer prüfen."
          },
          {
            "id": "starter",
            "text": "Als Einstieg: Rechteck 100×100 mm, Bilddicke 0,8–3,2 mm, Rahmenbreite 3 mm, Rahmendicke 4 mm. Zuerst klein testen."
          }
        ]
      },
      {
        "id": "interface",
        "title": "Arbeitsbereich und Datenschutz",
        "passages": [
          {
            "id": "layout",
            "text": "Links Einstellungen, mittig Viewer, rechts Fertigung und Export. Hilfe öffnet den Willkommensdialog erneut."
          },
          {
            "id": "privacy",
            "text": "Fotos werden lokal verarbeitet; Projekt-JSON enthält Fotos, nicht ohne Erlaubnis teilen. Vor Sprachwechsel speichern."
          }
        ]
      },
      {
        "id": "imagem",
        "title": "Bild und Ausschnitt",
        "passages": [
          {
            "id": "rotate",
            "text": "Bis zu vier Fotos importieren. Um 90° drehen oder horizontal spiegeln und Orientierung prüfen."
          },
          {
            "id": "fit-fill",
            "text": "Ausfüllen schneidet Überstände ab; Zoom und Versatz positionieren das Motiv."
          },
          {
            "id": "fit-contain",
            "text": "Einpassen vermeidet Beschnitt, kann aber Ränder erzeugen. Helligkeit, Kontrast und Gamma ändern Tonwerte, nicht die Originaldatei."
          }
        ]
      },
      {
        "id": "filtros",
        "title": "Filter und Spitzen",
        "passages": [
          {
            "id": "filter-portrait",
            "text": "Mit Porträt-Spitzenreduktion beginnen. Vorher/nachher vergleichen, damit Details nicht zu stark geglättet werden."
          },
          {
            "id": "filter-median",
            "text": "Median 3×3 reduziert isoliertes Rauschen; bilateral berücksichtigt Intensitätsunterschiede, Gauß glättet. Schärfen kann Rauschen verstärken."
          },
          {
            "id": "filter-section",
            "text": "Dickefilter wirken vor dem Rahmen. Axialen Gradient von 4 auf 3 oder 2 mm/mm senken und im Slicer prüfen. Keine Garantie für endgültige Krümmungs- oder Rahmenneigung."
          }
        ]
      },
      {
        "id": "modelo",
        "title": "Modellierung und Formen",
        "passages": [
          {
            "id": "shape-rect",
            "text": "12 Formen: Rechteck, Kreis/Ellipse, Herz, Sechseck, Achteck, geschlossene Kugel, Bogen, Zylinder, Kugelzone, Vase, Glocke und Kürbis."
          },
          {
            "id": "frame-cut",
            "text": "Mindestdicke muss unter Maximaldicke liegen. Rahmenbreite und -dicke sind unabhängig. Geschlossene Kugel ohne LED-Öffnung."
          },
          {
            "id": "adaptive-grid",
            "text": "Rechtecke: gleichmäßig/adaptiv, unabhängiger Mindestschritt 0,04 mm. Kleine Schritte erhöhen Dreiecke; adaptiv vereinfacht ruhige Bereiche. Andere Formen haben andere Grenzen."
          }
        ]
      },
      {
        "id": "projetos",
        "title": "CMYK, Leuchten und Zubehör",
        "passages": [
          {
            "id": "cmyk-explode",
            "text": "Experimentelles CMYK: weißer Diffusor plus vier Farbvolumen. 3MF/ZIP exportieren, Koordinaten erhalten und Filamente zuweisen. Farbkalibrierung und universelle AMS-Kompatibilität unbestätigt."
          },
          {
            "id": "lamp-explode",
            "text": "Leuchte: vier Paneele, Boden und Deckel. Einzelpaneel als HD-STL, kompletter Satz in Vorschauauflösung. Spiel testen und wärme­arme LED verwenden."
          },
          {
            "id": "acc-stand",
            "text": "Zubehör: Tischständer, offener Rahmen, Nutboden/-deckel, geschlossene Öse. Spiel an Maße anpassen und Probe drucken."
          }
        ]
      },
      {
        "id": "optica",
        "title": "Optische Kalibrierung",
        "passages": [
          {
            "id": "coupons",
            "text": "2–20 Prüfkörper mit steigender Dicke bei gleichem Material und gleichen Druckbedingungen erstellen."
          },
          {
            "id": "measurement",
            "text": "Bei konstanter Beleuchtung und Distanz I₀ und I messen. Dicke(mm);Transmission(%) eingeben, z. B. 0.8;52. Beer–Lambert anpassen und JSON speichern; Beispiel ist keine Messung."
          }
        ]
      },
      {
        "id": "impressao",
        "title": "Druck und K1",
        "passages": [
          {
            "id": "orientation",
            "text": "Aufrecht entspricht Z der Bildhöhe, flach der Dicke. Orientierung und Stabilität im Slicer prüfen."
          },
          {
            "id": "layer",
            "text": "K1-Referenz 220×220×250 mm. 0,08 und 0,04 mm sind experimentell, keine Herstellerzusage. Mit 40×30 mm Prüfkörpern 0,04/0,08/0,12 mm vergleichen; Schichthöhe im Slicer setzen."
          }
        ]
      },
      {
        "id": "visual",
        "title": "Viewer und Prüfung",
        "passages": [
          {
            "id": "filter-thickness",
            "text": "Viewer: 3D, Licht, Original, Farbkorrektur, Vergleich, Tonwert, Dicke und Gradient. Dicke: blau dünn, rot dick. Lichtsimulation näherungsweise."
          },
          {
            "id": "closed-open",
            "text": "Vorschau prüft offene Kanten, Nicht-Mannigfaltigkeit, Orientierung, Degeneration und Volumen; Selbstüberschneidungstest begrenzt. HD-Endnetz im Slicer prüfen."
          }
        ]
      },
      {
        "id": "exportacao",
        "title": "Export und Grenzen",
        "passages": [
          {
            "id": "formats",
            "text": "STL für monochrome Geometrie, komprimiertes Rechteck-3MF bis 2 Mio. Flächen. OBJ/ZIP Vorschau, PNG Bild, JSON Projekt oder Optikprofil."
          },
          {
            "id": "size-graph",
            "text": "100×100 mm bei 0,04×0,04 mm gleichmäßig: etwa 12,53 Mio. Dreiecke, 626,5 MB. Über 450 MB direkt speichern; über 1 GB noch nicht vollständig validiert."
          }
        ]
      },
      {
        "id": "problemas",
        "title": "Fehlersuche",
        "passages": [
          {
            "id": "spike-diagnosis",
            "text": "Bei Spitzen Schärfe/Kontrast senken, Median, Spitzenreduktion und Gradient nutzen. Bei Detailverlust weniger glätten; bei Dicke außerhalb der Grenzen Geometrie prüfen."
          },
          {
            "id": "fit-diagnosis",
            "text": "Bei großen Dateien Schritt erhöhen oder adaptiv wählen. Bei Passungsproblemen Testteil drucken und Seitenspiel anpassen. Keine privaten Fotos in Fehlerberichte."
          }
        ]
      },
      {
        "id": "estado",
        "title": "Validierung und Unterstützung",
        "passages": [
          {
            "id": "validation",
            "text": "Code, Browser, Slicer und realer Druck sind getrennte Prüfungen. CMYK, geschlossene Kugel und extreme Auflösung bleiben experimentell eingeschränkt."
          },
          {
            "id": "support-flow",
            "text": "Software kostenlos, Unterstützung freiwillig. Brasilien-Pix konfiguriert; internationale Zahlungsarten benötigen offizielle Links."
          }
        ]
      }
    ]
  },
  "ru": {
    "labels": [
      "Иллюстрированное краткое руководство",
      "Локализованная краткая версия охватывает 12 глав. Полное техническое руководство с 64 рисунками и подробными параметрами пока доступно на английском и португальском.",
      "Полное руководство (английский)",
      "Полное руководство (португальский)",
      "Вернуться в студию",
      "Печать / сохранить PDF",
      "Содержание",
      "Рис."
    ],
    "chapters": [
      {
        "id": "inicio",
        "title": "Первая литофания",
        "passages": [
          {
            "id": "physics",
            "text": "Литофания управляет проходящим светом толщиной: тонкие участки светлее, толстые темнее. Важны материал, источник света и качество печати."
          },
          {
            "id": "pipeline",
            "text": "Импортируйте фото, выберите монохромный режим, настройте кадрирование и фильтры, создайте модель и экспортируйте STL. Проверьте размеры и ориентацию в слайсере."
          },
          {
            "id": "starter",
            "text": "Для начала: прямоугольник 100×100 мм, толщина изображения 0,8–3,2 мм, рамка шириной 3 мм и толщиной 4 мм. Сначала малый образец."
          }
        ]
      },
      {
        "id": "interface",
        "title": "Рабочая область и приватность",
        "passages": [
          {
            "id": "layout",
            "text": "Слева настройки, в центре просмотр, справа изготовление и экспорт. Справка вновь открывает приветствие."
          },
          {
            "id": "privacy",
            "text": "Фото обрабатываются локально; JSON проекта содержит фотографии, не делитесь без разрешения. Перед сменой языка сохраните проект."
          }
        ]
      },
      {
        "id": "imagem",
        "title": "Фото и кадрирование",
        "passages": [
          {
            "id": "rotate",
            "text": "Импортируйте до четырёх фото. Поворот на 90° или горизонтальное отражение; проверьте ориентацию."
          },
          {
            "id": "fit-fill",
            "text": "Заполнение обрезает лишнее; масштаб и смещение помогают расположить объект."
          },
          {
            "id": "fit-contain",
            "text": "Вместить сохраняет фото, но возможны поля. Яркость, контраст и гамма меняют тон, а не оригинал."
          }
        ]
      },
      {
        "id": "filtros",
        "title": "Фильтры и пики",
        "passages": [
          {
            "id": "filter-portrait",
            "text": "Начните с портретного подавления пиков. Сравните до/после, чтобы не сгладить слишком много деталей."
          },
          {
            "id": "filter-median",
            "text": "Медианный фильтр 3×3 подавляет одиночный шум; билатеральный учитывает различия яркости, гауссов сглаживает. Резкость может усилить шум."
          },
          {
            "id": "filter-section",
            "text": "Фильтры толщины действуют до рамки. Попробуйте снизить осевой градиент с 4 до 3 или 2 мм/мм и проверьте в слайсере. Наклон кривых и рамки не гарантирован."
          }
        ]
      },
      {
        "id": "modelo",
        "title": "Моделирование и формы",
        "passages": [
          {
            "id": "shape-rect",
            "text": "12 форм: прямоугольник, круг/эллипс, сердце, шестиугольник, восьмиугольник, закрытая сфера, дуга, цилиндр, сферический пояс, ваза, колокол и тыква."
          },
          {
            "id": "frame-cut",
            "text": "Минимальная толщина меньше максимальной. Ширина и толщина рамки независимы. Закрытая сфера без отверстия LED."
          },
          {
            "id": "adaptive-grid",
            "text": "Прямоугольник: равномерная/адаптивная сетка, независимый шаг от 0,04 мм. Меньший шаг увеличивает число треугольников; адаптивность упрощает ровные зоны. Другие формы имеют иные пределы."
          }
        ]
      },
      {
        "id": "projetos",
        "title": "CMYK, светильники и аксессуары",
        "passages": [
          {
            "id": "cmyk-explode",
            "text": "Экспериментальный CMYK: белый рассеиватель и четыре цветовых объёма. Экспортируйте 3MF/ZIP, сохраните координаты и назначьте филаменты. Цветовая калибровка и универсальная AMS-совместимость не проверены."
          },
          {
            "id": "lamp-explode",
            "text": "Светильник: четыре панели, основание и крышка. Одна панель — HD STL, весь комплект — разрешение предпросмотра. Проверьте посадку, используйте малонагревающийся LED."
          },
          {
            "id": "acc-stand",
            "text": "Аксессуары: подставка, открытая рамка, основание/крышка с пазом, закрытая проушина. Настройте зазор по размерам и напечатайте пробу."
          }
        ]
      },
      {
        "id": "optica",
        "title": "Оптическая калибровка",
        "passages": [
          {
            "id": "coupons",
            "text": "Создайте 2–20 образцов возрастающей толщины при одинаковом материале и условиях печати."
          },
          {
            "id": "measurement",
            "text": "При постоянном источнике и расстоянии измерьте I₀ и I. Введите толщину(мм);пропускание(%), например 0.8;52. Аппроксимируйте Beer–Lambert и сохраните JSON; пример не измерение."
          }
        ]
      },
      {
        "id": "impressao",
        "title": "Печать и K1",
        "passages": [
          {
            "id": "orientation",
            "text": "Вертикально Z соответствует высоте фото, плашмя — толщине. Проверьте ориентацию и устойчивость в слайсере."
          },
          {
            "id": "layer",
            "text": "K1: 220×220×250 мм. 0,08 и 0,04 мм экспериментальны, не гарантия производителя. Сравните 0,04/0,08/0,12 мм на образцах 40×30 мм; слой задаётся в слайсере."
          }
        ]
      },
      {
        "id": "visual",
        "title": "Просмотр и проверка",
        "passages": [
          {
            "id": "filter-thickness",
            "text": "Режимы: 3D, свет, оригинал, коррекция цвета, сравнение, тон, толщина и градиент. Синий тонкий, красный толстый; симуляция света приближённая."
          },
          {
            "id": "closed-open",
            "text": "Предпросмотр проверяет открытые и неманифолдные рёбра, ориентацию, вырождение и объём; тест самопересечений ограничен. Итоговую HD-сетку проверьте в слайсере."
          }
        ]
      },
      {
        "id": "exportacao",
        "title": "Экспорт и ограничения",
        "passages": [
          {
            "id": "formats",
            "text": "STL для монохромной геометрии, сжатый 3MF прямоугольника до 2 млн граней. OBJ/ZIP — предпросмотр, PNG — изображение, JSON — проект или оптика."
          },
          {
            "id": "size-graph",
            "text": "100×100 мм при 0,04×0,04 мм: около 12,53 млн треугольников и 626,5 МБ. Свыше 450 МБ — запись на диск; свыше 1 ГБ полностью не проверено."
          }
        ]
      },
      {
        "id": "problemas",
        "title": "Устранение проблем",
        "passages": [
          {
            "id": "spike-diagnosis",
            "text": "При пиках снизьте резкость/контраст, примените медиану, удаление пиков и градиент. При потере деталей уменьшите сглаживание; выход толщины за пределы требует проверки геометрии."
          },
          {
            "id": "fit-diagnosis",
            "text": "При больших файлах увеличьте шаг или выберите адаптивный режим. При плохой посадке напечатайте пробу и скорректируйте зазор. Не публикуйте личные фото в отчётах."
          }
        ]
      },
      {
        "id": "estado",
        "title": "Валидация и поддержка",
        "passages": [
          {
            "id": "validation",
            "text": "Код, браузер, слайсер и физическая печать — разные проверки. CMYK, закрытая сфера и сверхвысокое разрешение имеют экспериментальные ограничения."
          },
          {
            "id": "support-flow",
            "text": "ПО бесплатно, поддержка добровольна. Pix настроен; международные способы требуют активации официальных ссылок."
          }
        ]
      }
    ]
  },
  "fr": {
    "labels": [
      "Guide de démarrage illustré",
      "Cette version abrégée localisée couvre 12 chapitres. Le manuel technique complet, avec 64 figures et paramètres détaillés, est actuellement disponible en anglais et en portugais.",
      "Manuel complet (anglais)",
      "Manuel complet (portugais)",
      "Retour au studio",
      "Imprimer / enregistrer PDF",
      "Sommaire",
      "Fig."
    ],
    "chapters": [
      {
        "id": "inicio",
        "title": "Première lithophanie",
        "passages": [
          {
            "id": "physics",
            "text": "Une lithophanie module la lumière par son épaisseur : les zones fines sont plus claires, les zones épaisses plus sombres. Le matériau, l’éclairage et l’impression influencent le résultat."
          },
          {
            "id": "pipeline",
            "text": "Importez une photo, choisissez le mode monochrome, réglez cadrage et filtres, générez le modèle et exportez le STL. Vérifiez dimensions et orientation dans le trancheur."
          },
          {
            "id": "starter",
            "text": "Pour commencer : rectangle 100×100 mm, épaisseur d’image 0,8–3,2 mm, cadre large de 3 mm et épais de 4 mm. Testez une petite pièce."
          }
        ]
      },
      {
        "id": "interface",
        "title": "Espace de travail et confidentialité",
        "passages": [
          {
            "id": "layout",
            "text": "Paramètres à gauche, visionneuse au centre, fabrication et export à droite. Aide rouvre la fenêtre d’accueil."
          },
          {
            "id": "privacy",
            "text": "Photos traitées localement ; le JSON contient les images, ne le partagez pas sans permission. Enregistrez avant de changer de langue."
          }
        ]
      },
      {
        "id": "imagem",
        "title": "Image et cadrage",
        "passages": [
          {
            "id": "rotate",
            "text": "Importez jusqu’à quatre photos. Rotation de 90° ou miroir horizontal ; vérifiez l’orientation."
          },
          {
            "id": "fit-fill",
            "text": "Remplir recadre l’excédent ; zoom et décalage positionnent le sujet."
          },
          {
            "id": "fit-contain",
            "text": "Contenir évite le recadrage mais peut laisser des bandes. Luminosité, contraste et gamma modifient les tons, pas le fichier original."
          }
        ]
      },
      {
        "id": "filtros",
        "title": "Filtres et pics",
        "passages": [
          {
            "id": "filter-portrait",
            "text": "Commencez par Portrait anti-pics. Comparez avant/après pour éviter un lissage excessif des détails."
          },
          {
            "id": "filter-median",
            "text": "Médian 3×3 réduit le bruit isolé ; le bilatéral tient compte des écarts d’intensité, le gaussien lisse. La netteté peut amplifier le bruit."
          },
          {
            "id": "filter-section",
            "text": "Les filtres d’épaisseur précèdent le cadre. Essayez un gradient axial de 4 à 3 ou 2 mm/mm et vérifiez dans le trancheur ; cela ne garantit pas la pente finale des surfaces courbes ou du cadre."
          }
        ]
      },
      {
        "id": "modelo",
        "title": "Modélisation et formes",
        "passages": [
          {
            "id": "shape-rect",
            "text": "12 formes : rectangle, cercle/ellipse, cœur, hexagone, octogone, sphère fermée, arc, cylindre, bande sphérique, vase, cloche et citrouille."
          },
          {
            "id": "frame-cut",
            "text": "L’épaisseur minimale doit être inférieure à la maximale. Largeur et épaisseur du cadre sont indépendantes. La sphère fermée n’a pas d’ouverture LED."
          },
          {
            "id": "adaptive-grid",
            "text": "Rectangle : triangulation uniforme/adaptative, pas indépendant minimal 0,04 mm. Un pas plus petit augmente les triangles ; l’adaptatif simplifie les zones peu variables. Autres limites selon la forme."
          }
        ]
      },
      {
        "id": "projetos",
        "title": "CMJN, lampes et accessoires",
        "passages": [
          {
            "id": "cmyk-explode",
            "text": "CMJN expérimental : diffuseur blanc et quatre volumes colorés. Exportez 3MF/ZIP, conservez les coordonnées et attribuez les filaments. Étalonnage couleur et compatibilité AMS universelle non validés."
          },
          {
            "id": "lamp-explode",
            "text": "Lampe : quatre panneaux, base et couvercle. Panneau seul en STL HD, kit complet en résolution d’aperçu. Testez le jeu et utilisez une LED peu chauffante."
          },
          {
            "id": "acc-stand",
            "text": "Accessoires : support de table, cadre ouvert, base/couvercle à rainure et œillet fermé. Ajustez le jeu aux dimensions et imprimez un échantillon."
          }
        ]
      },
      {
        "id": "optica",
        "title": "Étalonnage optique",
        "passages": [
          {
            "id": "coupons",
            "text": "Générez 2–20 éprouvettes d’épaisseur croissante avec matériau et conditions identiques."
          },
          {
            "id": "measurement",
            "text": "Mesurez I₀ et I à éclairage et distance constants. Saisissez épaisseur(mm);transmission(%), ex. 0.8;52. Ajustez Beer–Lambert et enregistrez le JSON ; l’exemple n’est pas une mesure."
          }
        ]
      },
      {
        "id": "impressao",
        "title": "Impression et K1",
        "passages": [
          {
            "id": "orientation",
            "text": "À la verticale, Z correspond à la hauteur de la photo ; à plat, à l’épaisseur. Vérifiez orientation et stabilité dans le trancheur."
          },
          {
            "id": "layer",
            "text": "K1 : 220×220×250 mm. 0,08 et 0,04 mm expérimentaux, sans garantie constructeur. Comparez 0,04/0,08/0,12 mm sur éprouvettes 40×30 mm ; réglez la couche dans le trancheur."
          }
        ]
      },
      {
        "id": "visual",
        "title": "Visualisation et audit",
        "passages": [
          {
            "id": "filter-thickness",
            "text": "Visionneuse : 3D, lumière, original, couleurs corrigées, comparaison, tons, épaisseur, gradient. Bleu fin, rouge épais ; simulation lumineuse approximative."
          },
          {
            "id": "closed-open",
            "text": "L’aperçu vérifie arêtes ouvertes, non-manifold, orientation, dégénérescence et volume ; test d’auto-intersections limité. Vérifiez le maillage HD final dans le trancheur."
          }
        ]
      },
      {
        "id": "exportacao",
        "title": "Export et limites",
        "passages": [
          {
            "id": "formats",
            "text": "STL pour géométrie monochrome, 3MF rectangle compressé jusqu’à 2 millions de faces. OBJ/ZIP en aperçu, PNG image, JSON projet ou profil optique."
          },
          {
            "id": "size-graph",
            "text": "100×100 mm à 0,04×0,04 mm uniforme : 12,53 millions de triangles, 626,5 Mo. Au-delà de 450 Mo, écriture directe ; plus de 1 Go non entièrement validé."
          }
        ]
      },
      {
        "id": "problemas",
        "title": "Dépannage",
        "passages": [
          {
            "id": "spike-diagnosis",
            "text": "En cas de pics, réduisez netteté/contraste, utilisez médian, anti-pics et gradient. Si détails perdus, réduisez lissage ; si épaisseur hors limites, examinez la géométrie."
          },
          {
            "id": "fit-diagnosis",
            "text": "Fichier trop grand : augmentez le pas ou choisissez adaptatif. Mauvais ajustement : imprimez un échantillon et ajustez le jeu. Pas de photos privées dans les rapports."
          }
        ]
      },
      {
        "id": "estado",
        "title": "Validation et soutien",
        "passages": [
          {
            "id": "validation",
            "text": "Code, navigateur, trancheur et impression physique sont des validations distinctes. CMJN, sphère fermée et très haute résolution restent expérimentaux."
          },
          {
            "id": "support-flow",
            "text": "Logiciel gratuit, soutien volontaire. Pix brésilien configuré ; moyens internationaux en attente de liens officiels."
          }
        ]
      }
    ]
  },
  "es": {
    "labels": [
      "Guía de inicio ilustrada",
      "Esta versión abreviada localizada cubre 12 capítulos. El manual técnico completo, con 64 figuras y parámetros detallados, está disponible actualmente en inglés y portugués.",
      "Manual completo (inglés)",
      "Manual completo (portugués)",
      "Volver al estudio",
      "Imprimir / guardar PDF",
      "Índice",
      "Fig."
    ],
    "chapters": [
      {
        "id": "inicio",
        "title": "Primera litofanía",
        "passages": [
          {
            "id": "physics",
            "text": "Una litofanía regula la luz mediante el espesor: las zonas finas son más claras y las gruesas más oscuras. Influyen el material, la luz y la impresión."
          },
          {
            "id": "pipeline",
            "text": "Importe una foto, elija modo monocromático, ajuste encuadre y filtros, genere el modelo y exporte STL. Compruebe dimensiones y orientación en el laminador."
          },
          {
            "id": "starter",
            "text": "Para empezar: rectángulo 100×100 mm, espesor de imagen 0,8–3,2 mm, marco de 3 mm de ancho y 4 mm de espesor. Imprima primero una muestra pequeña."
          }
        ]
      },
      {
        "id": "interface",
        "title": "Espacio de trabajo y privacidad",
        "passages": [
          {
            "id": "layout",
            "text": "Configuración a la izquierda, visor al centro, fabricación y exportación a la derecha. Ayuda vuelve a abrir la bienvenida."
          },
          {
            "id": "privacy",
            "text": "Las fotos se procesan localmente; el JSON incluye fotos, no lo comparta sin permiso. Guarde antes de cambiar de idioma."
          }
        ]
      },
      {
        "id": "imagem",
        "title": "Imagen y encuadre",
        "passages": [
          {
            "id": "rotate",
            "text": "Importe hasta cuatro fotos. Gire 90° o refleje horizontalmente y compruebe la orientación."
          },
          {
            "id": "fit-fill",
            "text": "Rellenar recorta lo sobrante; zoom y desplazamiento sitúan el motivo."
          },
          {
            "id": "fit-contain",
            "text": "Contener evita el recorte, pero puede dejar bandas. Brillo, contraste y gamma ajustan tonos sin modificar el archivo original."
          }
        ]
      },
      {
        "id": "filtros",
        "title": "Filtros y picos",
        "passages": [
          {
            "id": "filter-portrait",
            "text": "Empiece con Retrato antipicos. Compare antes/después para evitar suavizar demasiado los detalles."
          },
          {
            "id": "filter-median",
            "text": "Mediana 3×3 reduce ruido aislado; bilateral considera diferencias de intensidad y gaussiano suaviza. La nitidez puede amplificar el ruido."
          },
          {
            "id": "filter-section",
            "text": "Los filtros de espesor preceden al marco. Pruebe bajar el gradiente axial de 4 a 3 o 2 mm/mm y revise en el laminador; no garantiza la pendiente final en curvas o marco."
          }
        ]
      },
      {
        "id": "modelo",
        "title": "Modelado y formas",
        "passages": [
          {
            "id": "shape-rect",
            "text": "12 formas: rectángulo, círculo/elipse, corazón, hexágono, octógono, esfera cerrada, arco, cilindro, banda esférica, jarrón, campana y calabaza."
          },
          {
            "id": "frame-cut",
            "text": "El espesor mínimo debe ser inferior al máximo. Ancho y espesor del marco son independientes. La esfera cerrada no tiene abertura LED."
          },
          {
            "id": "adaptive-grid",
            "text": "Rectángulo: triangulación uniforme/adaptativa, paso independiente mínimo 0,04 mm. Pasos pequeños aumentan triángulos; adaptativa simplifica zonas suaves. Otras formas tienen límites distintos."
          }
        ]
      },
      {
        "id": "projetos",
        "title": "CMYK, lámparas y accesorios",
        "passages": [
          {
            "id": "cmyk-explode",
            "text": "CMYK experimental: difusor blanco y cuatro volúmenes de color. Exporte 3MF/ZIP, conserve coordenadas y asigne filamentos. Calibración cromática y compatibilidad AMS universal no validadas."
          },
          {
            "id": "lamp-explode",
            "text": "Lámpara: cuatro paneles, base y tapa. Panel individual en STL HD, kit completo en resolución de vista previa. Pruebe holguras y use LED de baja emisión térmica."
          },
          {
            "id": "acc-stand",
            "text": "Accesorios: soporte de mesa, marco abierto, base/tapa con canal y anilla cerrada. Ajuste holgura a las dimensiones e imprima una muestra."
          }
        ]
      },
      {
        "id": "optica",
        "title": "Calibración óptica",
        "passages": [
          {
            "id": "coupons",
            "text": "Genere 2–20 probetas de espesor creciente con el mismo material y condiciones de impresión."
          },
          {
            "id": "measurement",
            "text": "Mida I₀ e I con luz y distancia constantes. Introduzca espesor(mm);transmisión(%), p. ej. 0.8;52. Ajuste Beer–Lambert y guarde JSON; el ejemplo no es una medición."
          }
        ]
      },
      {
        "id": "impressao",
        "title": "Impresión y K1",
        "passages": [
          {
            "id": "orientation",
            "text": "En vertical, Z corresponde a la altura de la foto; tumbada, al espesor. Compruebe orientación y estabilidad en el laminador."
          },
          {
            "id": "layer",
            "text": "K1: 220×220×250 mm. 0,08 y 0,04 mm son experimentales, no garantía del fabricante. Compare 0,04/0,08/0,12 mm en probetas 40×30 mm; ajuste capa en el laminador."
          }
        ]
      },
      {
        "id": "visual",
        "title": "Visualización y auditoría",
        "passages": [
          {
            "id": "filter-thickness",
            "text": "Visor: 3D, luz, original, color ajustado, comparación, tonos, espesor y gradiente. Azul fino, rojo grueso; simulación de luz aproximada."
          },
          {
            "id": "closed-open",
            "text": "La vista previa revisa aristas abiertas, no manifold, orientación, degeneración y volumen; prueba de autointersección limitada. Revise la malla HD final en el laminador."
          }
        ]
      },
      {
        "id": "exportacao",
        "title": "Exportación y límites",
        "passages": [
          {
            "id": "formats",
            "text": "STL para geometría monocromática; 3MF rectangular comprimido hasta 2 millones de caras. OBJ/ZIP vista previa, PNG imagen, JSON proyecto o perfil óptico."
          },
          {
            "id": "size-graph",
            "text": "100×100 mm a 0,04×0,04 mm uniforme: 12,53 millones de triángulos, 626,5 MB. Más de 450 MB requiere escritura directa; más de 1 GB no validado por completo."
          }
        ]
      },
      {
        "id": "problemas",
        "title": "Solución de problemas",
        "passages": [
          {
            "id": "spike-diagnosis",
            "text": "Si hay picos, reduzca nitidez/contraste y use mediana, antipicos y gradiente. Si faltan detalles, reduzca suavizado; espesor fuera de límites exige revisar geometría."
          },
          {
            "id": "fit-diagnosis",
            "text": "Archivo grande: aumente el paso o use adaptativa. Mal encaje: imprima una muestra y ajuste holgura por lado. No publique fotos privadas al informar errores."
          }
        ]
      },
      {
        "id": "estado",
        "title": "Validación y apoyo",
        "passages": [
          {
            "id": "validation",
            "text": "Código, navegador, laminador e impresión física son validaciones distintas. CMYK, esfera cerrada y ultra alta resolución tienen límites experimentales."
          },
          {
            "id": "support-flow",
            "text": "Software gratuito, apoyo voluntario. Pix brasileño configurado; métodos internacionales pendientes de enlaces oficiales."
          }
        ]
      }
    ]
  }
};
