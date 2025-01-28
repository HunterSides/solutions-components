/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

const index = require('./index-2c21082d.js');
const utils = require('./utils-30344ce0.js');
const loadModules = require('./loadModules-e9d8977c.js');
const locale = require('./locale-0a273172.js');
const languageSwitcher = require('./languageSwitcher-19a22439.js');
require('./index-90ef3c01.js');
require('./esri-loader-08dc41bd.js');
require('./_commonjsHelpers-baf43783.js');
require('./languageUtil-a3e1eafd.js');

const LANGUAGE_DATA = {
    full: {
        ar: {
            language: "Arabic",
            translated: "عربي",
        },
        bg: {
            language: "Bulgarian",
            translated: "Български",
        },
        bs: {
            language: "Bosnian",
            translated: "Bosanski",
        },
        ca: {
            language: "Catalan",
            translated: "Català",
        },
        cs: {
            language: "Czech",
            translated: "čeština",
        },
        da: {
            language: "Danish",
            translated: "Dansk",
        },
        de: {
            language: "German",
            translated: "Deutsch",
        },
        el: {
            language: "Greek",
            translated: "Ελλάδα",
        },
        en: {
            language: "English",
            translated: "English",
        },
        es: {
            language: "Spanish",
            translated: "Español",
        },
        et: {
            language: "Estonian",
            translated: "Eesti",
        },
        fi: {
            language: "Finnish",
            translated: "Suomi",
        },
        fr: {
            language: "French",
            translated: "Français",
        },
        he: {
            language: "Hebrew",
            translated: "עברית",
        },
        hr: {
            language: "Croatian",
            translated: "Hrvatski",
        },
        hu: {
            language: "Hungarian",
            translated: "Magyar",
        },
        id: {
            language: "Indonesian",
            translated: "Bahasa Indonesia",
            supportsAutoTranslate: true,
        },
        it: {
            language: "Italian",
            translated: "Italiano",
        },
        ja: {
            language: "Japanese",
            translated: "日本語",
        },
        ko: {
            language: "Korean",
            translated: "한국어",
        },
        lt: {
            language: "Lithuanian",
            translated: "Lietuvių",
        },
        lv: {
            language: "Latvian",
            translated: "Latviešu",
        },
        nb: {
            language: "Norwegian",
            translated: "Norsk",
        },
        nl: {
            language: "Dutch",
            translated: "Nederlands",
        },
        pl: {
            language: "Polish",
            translated: "Polski",
        },
        "pt-BR": {
            language: "Portuguese (Brazil)",
            translated: "Português (Brasil)",
        },
        "pt-PT": {
            language: "Portuguese (Portugal)",
            translated: "Português (Portugal)",
        },
        ro: {
            language: "Romanian",
            translated: "Română",
        },
        ru: {
            language: "Russian",
            translated: "Русский",
        },
        sk: {
            language: "Slovak",
            translated: "Slovenčina",
        },
        sl: {
            language: "Slovenian",
            translated: "Slovenščina",
        },
        sr: {
            language: "Serbian",
            translated: "Srpski",
        },
        sv: {
            language: "Swedish",
            translated: "Svenska",
        },
        th: {
            language: "Thai",
            translated: "ไทย",
        },
        tr: {
            language: "Turkish",
            translated: "Türkiye",
        },
        uk: {
            language: "Ukrainian",
            translated: "Україна",
        },
        vi: {
            language: "Vietnamese",
            translated: "Tiếng Việt",
        },
        "zh-CN": {
            language: "Simplified Chinese",
            translated: "简体中文",
        },
        "zh-HK": {
            language: "Traditional Chinese (Hong Kong)",
            translated: "繁體中文（香港）",
        },
        "zh-TW": {
            language: "Traditional Chinese (Taiwan)",
            translated: "繁體中文（台灣）",
        },
    },
    partial: {
        ab: {
            language: "Abkhaz",
            translated: "Аҧсуа",
        },
        aa: {
            language: "Afar",
            translated: "Afar",
        },
        af: {
            language: "Afrikaans",
            translated: "Afrikaans",
            supportsAutoTranslate: true,
        },
        ak: {
            language: "Akan",
            translated: "Akan",
        },
        sq: {
            language: "Albanian",
            translated: "Shqip",
            supportsAutoTranslate: true,
        },
        am: {
            language: "Amharic",
            translated: "አማርኛ",
            supportsAutoTranslate: true,
        },
        an: {
            language: "Aragonese",
            translated: "Aragonés",
        },
        hy: {
            language: "Armenian",
            translated: "Հայերեն",
            supportsAutoTranslate: true,
        },
        as: {
            language: "Assamese",
            translated: "অসমীয়া",
            supportsAutoTranslate: true,
        },
        av: {
            language: "Avaric",
            translated: "авар мацӀ",
        },
        ae: {
            language: "Avestan",
            translated: "Avesta",
        },
        ay: {
            language: "Aymara",
            translated: "aymar aru",
        },
        az: {
            language: "Azerbaijani",
            translated: "azərbaycan dili",
        },
        bm: {
            language: "Bambara",
            translated: "bamanankan",
        },
        ba: {
            language: "Bashkir",
            translated: "Башҡорт теле",
            supportsAutoTranslate: true,
        },
        eu: {
            language: "Basque",
            translated: "euskara",
            supportsAutoTranslate: true,
        },
        be: {
            language: "Belarusian",
            translated: "Беларуская",
        },
        bn: {
            language: "Bengali",
            translated: "বাংলা",
        },
        bh: {
            language: "Bihari",
            translated: "भोजपुरी",
        },
        bi: {
            language: "Bislama",
            translated: "Bislama",
        },
        br: {
            language: "Breton",
            translated: "Brezhoneg",
        },
        my: {
            language: "Burmese",
            translated: "ဗမာစာ",
        },
        ch: {
            language: "Chamorro",
            translated: "Chamoru",
        },
        ce: {
            language: "Chechen",
            translated: "нохчийн мотт",
        },
        ny: {
            language: "Chichewa",
            translated: "chiCheŵa",
        },
        cu: {
            language: "Church Slavic",
            translated: "ѩзыкъ словѣньскъ",
        },
        cv: {
            language: "Chuvash",
            translated: "чӑваш чӗлхи",
        },
        kw: {
            language: "Cornish",
            translated: "Kernewek",
        },
        co: {
            language: "Corsican",
            translated: "corsu",
        },
        cr: {
            language: "Cree",
            translated: "ᓀᐦᐃᔭᐍᐏᐣ",
        },
        dv: {
            language: "Divehi",
            translated: "ދިވެހި",
            supportsAutoTranslate: true,
        },
        eo: {
            language: "Esperanto",
            translated: "Esperanto",
        },
        ee: {
            language: "Ewe",
            translated: "Ɛʋɛgbɛ",
        },
        fo: {
            language: "Faroese",
            translated: "føroyskt",
            supportsAutoTranslate: true,
        },
        fj: {
            language: "Fijian",
            translated: "Vosa Vakaviti",
        },
        ff: {
            language: "Fulah",
            translated: "Fulfulde",
        },
        gl: {
            language: "Galician",
            translated: "galego",
            supportsAutoTranslate: true,
        },
        ka: {
            language: "Georgian",
            translated: "ქართული",
            supportsAutoTranslate: true,
        },
        gn: {
            language: "Guarani",
            translated: "Avañe'ẽ",
        },
        gu: {
            language: "Gujarati",
            translated: "ગુજરાતી",
            supportsAutoTranslate: true,
        },
        ht: {
            language: "Haitian Creole",
            translated: "Kreyòl Ayisyen",
            supportsAutoTranslate: true,
        },
        ha: {
            language: "Hausa",
            translated: "هَوُسَ",
            supportsAutoTranslate: true,
        },
        hz: {
            language: "Herero",
            translated: "Otjiherero",
        },
        hi: {
            language: "Hindi",
            translated: "हिन्दी",
        },
        ho: {
            language: "Hiri Motu",
            translated: "Hiri Motu",
        },
        is: {
            language: "Icelandic",
            translated: "Íslenska",
            supportsAutoTranslate: true,
        },
        io: {
            language: "Ido",
            translated: "Ido",
        },
        ig: {
            language: "Igbo",
            translated: "Asụsụ Igbo",
            supportsAutoTranslate: true,
        },
        ia: {
            language: "Interlingua",
            translated: "Interlingua",
        },
        ie: {
            language: "Interlingue",
            translated: "Interlingue",
        },
        iu: {
            language: "Inuktitut",
            translated: "ᐃᓄᒃᑎᑐᑦ",
            supportsAutoTranslate: true,
        },
        ip: {
            language: "Inupiaq",
            translated: "Iñupiaq",
        },
        ga: {
            language: "Irish",
            translated: "Gaeilge",
            supportsAutoTranslate: true,
        },
        jv: {
            language: "Javanese",
            translated: "ꦧꦱꦗꦮ",
        },
        kl: {
            language: "Kalaallisut",
            translated: "kalaallisut",
        },
        kn: {
            language: "Kannada",
            translated: "ಕನ್ನಡ",
            supportsAutoTranslate: true,
        },
        kr: {
            language: "Kanuri",
            translated: "Kanuri",
        },
        ks: {
            language: "Kashmiri",
            translated: "कश्मीरी",
            supportsAutoTranslate: true,
        },
        kk: {
            language: "Kazakh",
            translated: "қазақ тілі",
            supportsAutoTranslate: true,
        },
        km: {
            language: "Khmer",
            translated: "ខ្មែរ",
            supportsAutoTranslate: true,
        },
        ki: {
            language: "Kikuyu",
            translated: "Gĩkũyũ",
        },
        rw: {
            language: "Kinyarwanda",
            translated: "Kinyarwanda",
            supportsAutoTranslate: true,
        },
        rn: {
            language: "Kirundi",
            translated: "Ikirundi",
        },
        kv: {
            language: "Komi",
            translated: "коми кыв",
        },
        kg: {
            language: "Kongo",
            translated: "Kikongo",
        },
        ku: {
            language: "Kurdish",
            translated: "Kurdî",
            supportsAutoTranslate: true,
        },
        kj: {
            language: "Kwanyama",
            translated: "Kuanyama",
        },
        ky: {
            language: "Kyrgyz",
            translated: "Кыргызча",
        },
        lo: {
            language: "Lao",
            translated: "ພາສາລາວ",
            supportsAutoTranslate: true,
        },
        la: {
            language: "Latin",
            translated: "latine",
        },
        li: {
            language: "Limburgish",
            translated: "Limburgs",
        },
        ln: {
            language: "Lingala",
            translated: "Lingála",
        },
        lu: {
            language: "Luba-Katanga",
            translated: "Kiluba",
        },
        lg: {
            language: "Luganda",
            translated: "Luganda",
        },
        lb: {
            language: "Luxembourgish",
            translated: "Lëtzebuergesch",
        },
        mk: {
            language: "Macedonian",
            translated: "македонски јазик",
            supportsAutoTranslate: true,
        },
        mg: {
            language: "Malagasy",
            translated: "fiteny malagasy",
            supportsAutoTranslate: true,
        },
        ms: {
            language: "Malay",
            translated: "Bahasa Melayu",
            supportsAutoTranslate: true,
        },
        ml: {
            language: "Malayalam",
            translated: "മലയാളം",
            supportsAutoTranslate: true,
        },
        mt: {
            language: "Maltese",
            translated: "Malti",
            supportsAutoTranslate: true,
        },
        gv: {
            language: "Manx",
            translated: "Gailck",
        },
        mi: {
            language: "Maori",
            translated: "te reo Māori",
            supportsAutoTranslate: true,
        },
        mr: {
            language: "Marathi",
            translated: "मराठी",
            supportsAutoTranslate: true,
        },
        mh: {
            language: "Marshallese",
            translated: "Kajin M̧ajeļ",
        },
        mn: {
            language: "Mongolian",
            translated: "Монгол хэл",
        },
        na: {
            language: "Nauru",
            translated: "Ekakairũ Naoero",
        },
        nv: {
            language: "Navajo",
            translated: "Diné bizaad",
        },
        ng: {
            language: "Ndonga",
            translated: "Owambo",
        },
        ne: {
            language: "Nepali",
            translated: "नेपाली",
            supportsAutoTranslate: true,
        },
        nd: {
            language: "North Ndebele",
            translated: "isiNdebele",
        },
        se: {
            language: "Northern Sami",
            translated: "Davvisámegiella",
        },
        no: {
            language: "Norwegian",
            translated: "Norsk",
        },
        nn: {
            language: "Norwegian Nynorsk",
            translated: "Norsk nynorsk",
        },
        ii: {
            language: "Nuosu",
            translated: "ꆈꌠ꒿ Nuosuhxop",
        },
        oc: {
            language: "Occitan",
            translated: "occitan",
        },
        oj: {
            language: "Ojibwe",
            translated: "ᐊᓂᔑᓈᐯᒧᐎᓐ",
        },
        or: {
            language: "Oriya",
            translated: "ଓଡ଼ିଆ",
            supportsAutoTranslate: true,
        },
        om: {
            language: "Oromo",
            translated: "Afaan Oromoo",
        },
        os: {
            language: "Ossetian",
            translated: "ирон æвзаг",
        },
        pi: {
            language: "Pali",
            translated: "पाऴि",
        },
        pa: {
            language: "Panjabi",
            translated: "ਪੰਜਾਬੀ",
        },
        ps: {
            language: "Pashto",
            translated: "پښتو",
            supportsAutoTranslate: true,
        },
        fa: {
            language: "Persian",
            translated: "فارسی",
            supportsAutoTranslate: true,
        },
        qu: {
            language: "Quechua",
            translated: "Runa Simi",
        },
        rm: {
            language: "Romansh",
            translated: "rumantsch grischun",
        },
        sm: {
            language: "Samoan",
            translated: "gagana fa'a Samoa",
            supportsAutoTranslate: true,
        },
        sg: {
            language: "Sango",
            translated: "yângâ tî sängö",
        },
        sa: {
            language: "Sanskrit",
            translated: "संस्कृतम्",
        },
        sc: {
            language: "Sardinian",
            translated: "sardu",
        },
        gd: {
            language: "Scottish Gaelic",
            translated: "Gàidhlig",
        },
        sn: {
            language: "Shona",
            translated: "chiShona",
        },
        sd: {
            language: "Sindhi",
            translated: "सिन्धी",
            supportsAutoTranslate: true,
        },
        si: {
            language: "Sinhala",
            translated: "සිංහල",
            supportsAutoTranslate: true,
        },
        so: {
            language: "Somali",
            translated: "Soomaaliga",
            supportsAutoTranslate: true,
        },
        nr: {
            language: "South Ndebele",
            translated: "isiNdebele",
        },
        st: {
            language: "Southern Sotho",
            translated: "Sesotho",
        },
        su: {
            language: "Sundanese",
            translated: "Basa Sunda",
        },
        sw: {
            language: "Swahili",
            translated: "Kiswahili",
            supportsAutoTranslate: true,
        },
        ss: {
            language: "Swati",
            translated: "SiSwati",
        },
        tl: {
            language: "Tagalog",
            translated: "Wikang Tagalog",
        },
        ty: {
            language: "Tahitian",
            translated: "Reo Tahiti",
            supportsAutoTranslate: true,
        },
        tg: {
            language: "Tajik",
            translated: "тоҷикӣ",
        },
        ta: {
            language: "Tamil",
            translated: "தமிழ்",
            supportsAutoTranslate: true,
        },
        tt: {
            language: "Tatar",
            translated: "татар теле",
            supportsAutoTranslate: true,
        },
        te: {
            language: "Telugu",
            translated: "తెలుగు",
            supportsAutoTranslate: true,
        },
        bo: {
            language: "Tibetan",
            translated: "བོད་ཡིག",
            supportsAutoTranslate: true,
        },
        ti: {
            language: "Tigrinya",
            translated: "ትግርኛ",
            supportsAutoTranslate: true,
        },
        to: {
            language: "Tonga",
            translated: "faka Tonga",
            supportsAutoTranslate: true,
        },
        ts: {
            language: "Tsonga",
            translated: "Xitsonga",
        },
        tn: {
            language: "Tswana",
            translated: "Setswana",
        },
        tk: {
            language: "Turkmen",
            translated: "Türkmen",
            supportsAutoTranslate: true,
        },
        tw: {
            language: "Twi",
            translated: "Twi",
        },
        ug: {
            language: "Uighur",
            translated: "Uyƣurqə",
        },
        ur: {
            language: "Urdu",
            translated: "اردو",
            supportsAutoTranslate: true,
        },
        uz: {
            language: "Uzbek",
            translated: "O'zbek",
            supportsAutoTranslate: true,
        },
        ve: {
            language: "Venda",
            translated: "Tshivenḓa",
        },
        vo: {
            language: "Volapük",
            translated: "Volapük",
        },
        wa: {
            language: "Walloon",
            translated: "walon",
        },
        cy: {
            language: "Welsh",
            translated: "Cymraeg",
            supportsAutoTranslate: true,
        },
        fy: {
            language: "Western Frisian",
            translated: "Frysk",
        },
        wo: {
            language: "Wolof",
            translated: "Wollof",
        },
        xh: {
            language: "Xhosa",
            translated: "isiXhosa",
            supportsAutoTranslate: true,
        },
        yi: {
            language: "Yiddish",
            translated: "ייִדיש",
        },
        yo: {
            language: "Yoruba",
            translated: "Yorùbá",
            supportsAutoTranslate: true,
        },
        za: {
            language: "Zhuang",
            translated: "Saɯ cueŋƅ",
        },
        zu: {
            language: "Zulu",
            translated: "isiZulu",
            supportsAutoTranslate: true,
        },
    },
};

const instantAppsLanguageTranslatorCss = ".sc-instant-apps-language-translator-h{display:block}.sc-instant-apps-language-translator-h calcite-modal.sc-instant-apps-language-translator{--calcite-modal-content-padding:0}.sc-instant-apps-language-translator-h .instant-apps-language-translator__header.sc-instant-apps-language-translator{display:flex;justify-content:space-between;width:100%}.sc-instant-apps-language-translator-h .instant-apps-language-translator__header-text.sc-instant-apps-language-translator{font-size:18px}.sc-instant-apps-language-translator-h .instant-apps-language-translator__saving-indicator.sc-instant-apps-language-translator{display:flex;align-items:center;font-size:14.5px;color:var(--calcite-color-brand)}.sc-instant-apps-language-translator-h .instant-apps-language-translator__writing-icon.sc-instant-apps-language-translator{display:flex;justify-content:center;align-items:center;margin-right:5px}.sc-instant-apps-language-translator-h .instant-apps-language-translator__close-button.sc-instant-apps-language-translator{width:175px}.sc-instant-apps-language-translator-h .instant-apps-language-translator__header-tip.sc-instant-apps-language-translator{padding:20px;max-width:45vw}.sc-instant-apps-language-translator-h .instant-apps-language-translator__top-bar.sc-instant-apps-language-translator{display:flex;width:100%;position:sticky;top:-2%;background:var(--calcite-color-foreground-1);z-index:1}.sc-instant-apps-language-translator-h .instant-apps-language-translator__top-bar.sc-instant-apps-language-translator calcite-label.sc-instant-apps-language-translator{--calcite-label-margin-bottom:0;font-weight:var(--calcite-font-weight-medium)}.sc-instant-apps-language-translator-h .instant-apps-language-translator__top-bar-section.sc-instant-apps-language-translator{box-sizing:border-box;display:flex;align-items:center;width:50%;padding:0.5%}.sc-instant-apps-language-translator-h .instant-apps-language-translator__user-lang-text.sc-instant-apps-language-translator{font-weight:var(--calcite-font-weight-medium)}.sc-instant-apps-language-translator-h .instant-apps-language-translator__top-bar-section.sc-instant-apps-language-translator:first-child{display:flex;justify-content:space-between}.sc-instant-apps-language-translator-h .instant-apps-language-translator__top-bar-section.sc-instant-apps-language-translator:nth-child(2) calcite-select.sc-instant-apps-language-translator{width:255px}.sc-instant-apps-language-translator-h .instant-apps-language-translator__collapse-search-container.sc-instant-apps-language-translator{display:flex;justify-content:space-between}.sc-instant-apps-language-translator-h .instant-apps-language-translator__collapse-search-container.sc-instant-apps-language-translator calcite-input.sc-instant-apps-language-translator{width:300px;margin-left:30px}.sc-instant-apps-language-translator-h .instant-apps-language-translator__primary-content.sc-instant-apps-language-translator{display:flex;align-items:center}.sc-instant-apps-language-translator-h .instant-apps-language-translator__primary-content.sc-instant-apps-language-translator .instant-apps-language-translator__close-button.sc-instant-apps-language-translator,.sc-instant-apps-language-translator-h .instant-apps-language-translator__primary-content.sc-instant-apps-language-translator .instant-apps-language-translator__saving-indicator.sc-instant-apps-language-translator,.sc-instant-apps-language-translator-h .instant-apps-language-translator__primary-content.sc-instant-apps-language-translator .instant-apps-language-translator__last-auto-save.sc-instant-apps-language-translator{margin-right:20px}.ck.ck-reset.ck-editor.ck-rounded-corners.sc-instant-apps-language-translator{margin-top:10px !important;margin-left:55px !important}.ck-editor__editable.sc-instant-apps-language-translator{height:70px !important;font-size:0.875rem !important;line-height:1.375 !important}.ck.ck-editor__editable_inline.sc-instant-apps-language-translator>.sc-instant-apps-language-translator:first-child,.ck.ck-editor__editable_inline.sc-instant-apps-language-translator>.sc-instant-apps-language-translator:last-child{--ck-spacing-large:0.5rem !important}html[dir=rtl] .sc-instant-apps-language-translator-h .instant-apps-language-translator__primary-content.sc-instant-apps-language-translator .instant-apps-language-translator__close-button.sc-instant-apps-language-translator,html[dir=rtl] .sc-instant-apps-language-translator-h .instant-apps-language-translator__primary-content.sc-instant-apps-language-translator .instant-apps-language-translator__saving-indicator.sc-instant-apps-language-translator,html[dir=rtl] .sc-instant-apps-language-translator-h .instant-apps-language-translator__primary-content.sc-instant-apps-language-translator .instant-apps-language-translator__last-auto-save.sc-instant-apps-language-translator{margin-right:unset;margin-left:20px}";
const InstantAppsLanguageTranslatorStyle0 = instantAppsLanguageTranslatorCss;

const BASE = 'instant-apps-language-translator';
const CSS = {
    BASE,
    header: `${BASE}__header`,
    headerText: `${BASE}__header-text`,
    savingIndicator: `${BASE}__saving-indicator`,
    closeButton: `${BASE}__close-button`,
    headerTip: `${BASE}__header-tip`,
    topBar: `${BASE}__top-bar`,
    topBarSection: `${BASE}__top-bar-section`,
    collapseSearchContainer: `${BASE}__collapse-search-container`,
    userLangText: `${BASE}__user-lang-text`,
    lastItem: `${BASE}--last-item`,
    writingIcon: `${BASE}__writing-icon`,
    primaryContent: `${BASE}__primary-content`,
    lastAutoSave: `${BASE}__last-auto-save`,
};
const InstantAppsLanguageTranslator = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.translatorDataUpdated = index.createEvent(this, "translatorDataUpdated", 7);
        this.portalItem = undefined;
        this.appSettings = undefined;
        this.locales = undefined;
        this.open = false;
        this.userLocaleInputOnChangeCallback = undefined;
        this.translatedLocaleInputOnChangeCallback = undefined;
        this.saving = false;
        this.messages = undefined;
        this.isCollapse = true;
    }
    handleT9nItemUpdate() {
        this.translatorDataUpdated.emit();
    }
    handleLocaleChange() {
        this.initUIData();
        this.initSelectLanguage();
    }
    handleAppSettings() {
        this.initUIData();
        this.initSelectLanguage();
    }
    componentWillLoad() {
        utils.initExternalCKEditorStyles();
    }
    async componentDidLoad() {
        this.initialize();
    }
    async initialize() {
        const [intl, request] = await loadModules.loadModules(['esri/intl', 'esri/request']);
        this.intl = intl;
        this.request = request;
        await this.initMessages();
        this.initUIData();
        this.initPortalItemResourceT9nData();
        this.initSelectLanguage();
    }
    // Init t9n files
    async initMessages() {
        try {
            const { el } = this;
            const messages = await utils.getMessages(el);
            this.messages = messages;
            return Promise.resolve();
        }
        catch (_a) {
            return Promise.reject();
        }
    }
    initUIData() {
        // Initialize store with UI Data (for translator-item rendering)
        const { appSettings, locales } = this;
        const uiData = utils.generateUIData(appSettings, locales);
        utils.store.set('uiData', uiData);
    }
    // Initialize selected language
    initSelectLanguage() {
        var _a, _b;
        if (!this.intl)
            return;
        const { locales } = this;
        const initialLanguage = (_b = (_a = locales === null || locales === void 0 ? void 0 : locales[0]) === null || _a === void 0 ? void 0 : _a.locale) !== null && _b !== void 0 ? _b : this.intl.getLocale();
        const currentLanguage = utils.store.get('currentLanguage');
        const reselectLanguage = this.locales.filter(locale => locale.locale === currentLanguage).length === 0;
        if (reselectLanguage) {
            utils.store.set('currentLanguage', initialLanguage);
        }
    }
    // Fetch portal item resource associated with portal item. Fetch and store t9n data
    async initPortalItemResourceT9nData() {
        try {
            const portalItemResource = (await languageSwitcher.getPortalItemResource(this.portalItem));
            utils.store.set('portalItemResource', portalItemResource);
            const t9nData = await languageSwitcher.fetchResourceData(portalItemResource);
            utils.store.set('lastSave', t9nData.lastSave);
            utils.store.set('portalItemResourceT9n', t9nData !== null && t9nData !== void 0 ? t9nData : {});
        }
        catch (_a) { }
    }
    render() {
        return (index.h(index.Host, { key: 'ca098bb65294625c8e99c35a5ffa803f2bb84d18' }, this.renderDialog(), this.renderPopoverTip()));
    }
    renderDialog() {
        return (index.h("calcite-dialog", { open: this.open, scale: "l", placement: "cover", onCalciteDialogClose: this.close.bind(this) }, this.renderHeader(), this.renderContent(), this.renderPrimaryContent()));
    }
    renderPopoverTip() {
        var _a;
        return (index.h("calcite-popover", { label: "", referenceElement: "headerTip", placement: "trailing", "auto-close": true, closable: true }, index.h("div", { class: CSS.headerTip }, (_a = this.messages) === null || _a === void 0 ? void 0 : _a.headerTip)));
    }
    renderHeader() {
        return (index.h("header", { class: CSS.header, slot: "header-content" }, this.renderHeaderText()));
    }
    renderHeaderText() {
        const { messages } = this;
        return (index.h("div", { class: CSS.headerText }, index.h("span", null, messages === null || messages === void 0 ? void 0 : messages.header), index.h("calcite-button", { id: "headerTip", appearance: "transparent" }, index.h("calcite-icon", { icon: utils.EIcons.Popover, scale: "s" }))));
    }
    renderSavingIndicator() {
        var _a;
        const t9n = (_a = this.messages) === null || _a === void 0 ? void 0 : _a.saving;
        return (index.h("div", { class: CSS.savingIndicator }, index.h("calcite-loader", { label: t9n, inline: true }), index.h("span", null, t9n)));
    }
    renderContent() {
        const localeItems = utils.getLocales(this.locales);
        return (index.h("div", null, this.renderTopBar(), (localeItems === null || localeItems === void 0 ? void 0 : localeItems.length) > 0 ? this.renderUIData() : this.renderNotice()));
    }
    renderTopBar() {
        return (index.h("div", { class: CSS.topBar }, this.renderLeadingTopBarSection(), this.renderTrailingTopBarSection()));
    }
    renderLeadingTopBarSection() {
        return (index.h("div", { class: CSS.topBarSection }, this.renderUserLocale(), this.renderCollapseSearchContainer()));
    }
    renderUserLocale() {
        var _a;
        const languages = (_a = this.messages) === null || _a === void 0 ? void 0 : _a.languages;
        const localeFlag = locale.getComponentClosestLanguage();
        const langText = languages === null || languages === void 0 ? void 0 : languages[localeFlag];
        return index.h("div", { class: CSS.userLangText }, langText);
    }
    renderCollapseSearchContainer() {
        return (index.h("div", { class: CSS.collapseSearchContainer }, this.renderExpandCollapseButton(), this.renderSearch()));
    }
    renderExpandCollapseButton() {
        const { isCollapse, messages } = this;
        const text = isCollapse ? messages === null || messages === void 0 ? void 0 : messages.collapseAll : messages === null || messages === void 0 ? void 0 : messages.expandAll;
        return (index.h(index.Fragment, null, index.h("slot", { name: "primary-custom-action" }), index.h("slot", { name: "secondary-custom-action" }), index.h("calcite-button", { onClick: this.handleExpandCollapseAll.bind(this), appearance: "transparent", "icon-start": utils.EIcons.ExpandCollapse }, text)));
    }
    renderSearch() {
        var _a;
        return (index.h("instant-apps-language-translator-search", { onSuggestionSelected: this.onSuggestionSelect.bind(this), t9nPlaceholder: (_a = this.messages) === null || _a === void 0 ? void 0 : _a.searchPlaceholder }));
    }
    renderTrailingTopBarSection() {
        return (index.h("div", { class: CSS.topBarSection }, this.renderLanguageSelection(), index.h("slot", { name: "translation-custom-action" })));
    }
    renderLanguageSelection() {
        var _a;
        return (index.h("calcite-label", { layout: "inline" }, (_a = this.messages) === null || _a === void 0 ? void 0 :
            _a.translatedLanguage, index.h("calcite-select", { label: "", onCalciteSelectChange: this.handleLanguageSelection.bind(this) }, this.renderTranslatedLangOptions())));
    }
    renderTranslatedLangOptions() {
        const uiData = utils.store.get('uiData');
        const locales = uiData === null || uiData === void 0 ? void 0 : uiData.get('locales');
        const localeFlags = utils.getLocales(locales);
        const partialSupportLocales = Object.keys(LANGUAGE_DATA.partial);
        return localeFlags === null || localeFlags === void 0 ? void 0 : localeFlags.map(locale => {
            const isPartial = partialSupportLocales.indexOf(locale) !== -1;
            const type = isPartial ? 'partial' : 'full';
            const data = LANGUAGE_DATA[type];
            const { language, translated } = data[locale];
            const text = `${language} - ${translated}`;
            return (index.h("calcite-option", { key: `translated-lang-option-${locale}`, value: locale }, text));
        });
    }
    renderUIData() {
        if (!(utils.languageTranslatorState === null || utils.languageTranslatorState === void 0 ? void 0 : utils.languageTranslatorState.uiData))
            return;
        const uiDataKeys = utils.getUIDataKeys();
        return index.h("div", null, uiDataKeys === null || uiDataKeys === void 0 ? void 0 : uiDataKeys.map((key, keyIndex) => this.renderUIDataItem(key, keyIndex, uiDataKeys.length)));
    }
    renderNotice() {
        var _a;
        const noLanguage = (_a = this.messages) === null || _a === void 0 ? void 0 : _a.noLanguage;
        return (index.h("calcite-notice", { open: true, icon: "exclamation-mark-triangle", kind: "warning" }, index.h("div", { slot: "title" }, noLanguage === null || noLanguage === void 0 ? void 0 : noLanguage.title), index.h("div", { slot: "message" }, noLanguage === null || noLanguage === void 0 ? void 0 : noLanguage.message)));
    }
    renderUIDataItem(key, keyIndex, uiDataKeysLen) {
        var _a, _b;
        const translatedLanguageLabels = (_b = (_a = this.appSettings) === null || _a === void 0 ? void 0 : _a.translatedLanguageLabels) === null || _b === void 0 ? void 0 : _b[utils.languageTranslatorState.currentLanguage];
        const isLast = `${keyIndex === uiDataKeysLen - 1 ? CSS.lastItem : ''}`;
        const setting = this.appSettings.content.filter(contentItem => contentItem.id === key)[0];
        return (index.h("instant-apps-language-translator-item", { key: `${key}-${keyIndex}`, class: isLast, fieldName: key, translatedLanguageLabels: translatedLanguageLabels, setting: setting, userLocaleInputOnChangeCallback: async (fieldName, value) => {
                try {
                    await this.userLocaleInputOnChangeCallback(fieldName, value);
                    const resource = utils.store.get('portalItemResource');
                    utils.updateLastSave(resource);
                }
                catch (_a) { }
            }, translatedLocaleInputOnChangeCallback: async (fieldName, value, locale, resource) => {
                try {
                    await this.translatedLocaleInputOnChangeCallback(fieldName, value, locale, resource);
                    utils.updateLastSave(resource);
                }
                catch (_a) { }
            } }));
    }
    renderPrimaryContent() {
        var _a, _b;
        return (index.h("div", { class: CSS.primaryContent, slot: "footer-end" }, utils.store.get('saving') ? this.renderSavingIndicator() : null, utils.store.get('lastSave') ? (index.h("span", { key: "last-save", class: CSS.lastAutoSave }, (_a = this.messages) === null || _a === void 0 ? void 0 :
            _a.lastAutoSave, " ", this.intl.formatDate(utils.store.get('lastSave')))) : null, index.h("calcite-button", { onClick: () => (this.open = false), class: CSS.closeButton }, (_b = this.messages) === null || _b === void 0 ? void 0 : _b.close)));
    }
    handleExpandCollapseAll() {
        this.isCollapse = !this.isCollapse;
        const uiData = new Map(utils.languageTranslatorState.uiData);
        const uiDataKeys = utils.getUIDataKeys();
        uiDataKeys.forEach(key => (uiData.get(key).expanded = this.isCollapse));
        utils.store.set('uiData', uiData);
    }
    onSuggestionSelect(e) {
        const fieldName = e.detail;
        const uiData = new Map(utils.languageTranslatorState.uiData);
        const uiDataKeys = utils.getUIDataKeys();
        const handleSelection = (key) => {
            const setting = uiData.get(key);
            if (key === fieldName) {
                setting.selected = true;
                return;
            }
            setting.selected = false;
        };
        uiDataKeys.forEach(handleSelection);
        utils.store.set('uiData', uiData);
    }
    close() {
        this.open = false;
    }
    handleLanguageSelection(e) {
        const node = e.target;
        const value = node.value;
        utils.store.set('currentLanguage', value);
    }
    /**
     * Gets translation data for all languages and fields.
     */
    async getTranslationData() {
        return utils.store.get('portalItemResourceT9n');
    }
    /**
     * Updates translation data for all languages and fields.
     */
    async setTranslationData(data) {
        return utils.store.set('portalItemResourceT9n', data);
    }
    /**
     * Gets portal item resource containing the translation data.
     */
    async getPortalItemResource() {
        return utils.store.get('portalItemResource');
    }
    /**
     * Batch write data to associated portal item resource.
     */
    async batchWriteToPortalItemResource(data) {
        utils.store.set('saving', true);
        try {
            const resource = await this.getPortalItemResource();
            const lastSave = Date.now();
            utils.store.set('lastSave', lastSave);
            const dataStr = JSON.stringify(Object.assign(Object.assign({}, data), { lastSave }));
            const blobParts = [dataStr];
            const options = { type: 'application/json' };
            const blob = new Blob(blobParts, options);
            await resource.update(blob);
            setTimeout(() => utils.store.set('saving', false), 1500);
            this.translatorDataUpdated.emit();
            return Promise.resolve();
        }
        catch (err) {
            console.error('Error writing to portal item resource: ', err);
            utils.store.set('saving', false);
            return Promise.reject();
        }
    }
    get el() { return index.getElement(this); }
    static get watchers() { return {
        "locales": ["handleLocaleChange"],
        "appSettings": ["handleAppSettings"]
    }; }
};
InstantAppsLanguageTranslator.style = InstantAppsLanguageTranslatorStyle0;

exports.instant_apps_language_translator = InstantAppsLanguageTranslator;
