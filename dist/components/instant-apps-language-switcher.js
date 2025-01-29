/*!
 * Copyright 2022 Esri
 * Licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
import { proxyCustomElement, HTMLElement, createEvent, h } from '@stencil/core/internal/client';
import { g as getMessages } from './utils.js';
import { l as loadModules } from './loadModules2.js';
import { a as getDefaultLanguage } from './locale2.js';
import { d as defineCustomElement$4, g as getPortalItemResource, f as fetchResourceData } from './instant-apps-language-translator2.js';
import { d as defineCustomElement$5 } from './instant-apps-ckeditor-wrapper2.js';
import { d as defineCustomElement$3 } from './instant-apps-language-translator-item2.js';
import { d as defineCustomElement$2 } from './instant-apps-language-translator-search2.js';

function calculateLocale(locale, intl) {
    var _a;
    if (!locale)
        return 'en';
    const isPartial = !!((_a = LANGUAGE_DATA === null || LANGUAGE_DATA === void 0 ? void 0 : LANGUAGE_DATA.partial) === null || _a === void 0 ? void 0 : _a[locale]);
    if (isPartial) {
        return locale;
    }
    else {
        const normalizedLocale = intl.normalizeMessageBundleLocale(locale);
        return normalizedLocale == null ? 'en' : normalizedLocale;
    }
}
const LANGUAGE_DATA = {
    full: {
        'ar': {
            language: 'Arabic',
            translated: 'عربي',
        },
        'bg': {
            language: 'Bulgarian',
            translated: 'Български',
        },
        'bs': {
            language: 'Bosnian',
            translated: 'Bosanski',
        },
        'ca': {
            language: 'Catalan',
            translated: 'Català',
        },
        'cs': {
            language: 'Czech',
            translated: 'čeština',
        },
        'da': {
            language: 'Danish',
            translated: 'Dansk',
        },
        'de': {
            language: 'German',
            translated: 'Deutsch',
        },
        'el': {
            language: 'Greek',
            translated: 'Ελλάδα',
        },
        'en': {
            language: 'English',
            translated: 'English',
        },
        'es': {
            language: 'Spanish',
            translated: 'Español',
        },
        'et': {
            language: 'Estonian',
            translated: 'Eesti',
        },
        'fi': {
            language: 'Finnish',
            translated: 'Suomi',
        },
        'fr': {
            language: 'French',
            translated: 'Français',
        },
        'he': {
            language: 'Hebrew',
            translated: 'עברית',
        },
        'hr': {
            language: 'Croatian',
            translated: 'Hrvatski',
        },
        'hu': {
            language: 'Hungarian',
            translated: 'Magyar',
        },
        'id': {
            language: 'Indonesian',
            translated: 'Bahasa Indonesia',
            supportsAutoTranslate: true,
        },
        'it': {
            language: 'Italian',
            translated: 'Italiano',
        },
        'ja': {
            language: 'Japanese',
            translated: '日本語',
        },
        'ko': {
            language: 'Korean',
            translated: '한국어',
        },
        'lt': {
            language: 'Lithuanian',
            translated: 'Lietuvių',
        },
        'lv': {
            language: 'Latvian',
            translated: 'Latviešu',
        },
        'nb': {
            language: 'Norwegian',
            translated: 'Norsk',
        },
        'nl': {
            language: 'Dutch',
            translated: 'Nederlands',
        },
        'pl': {
            language: 'Polish',
            translated: 'Polski',
        },
        'pt-BR': {
            language: 'Portuguese (Brazil)',
            translated: 'Português (Brasil)',
        },
        'pt-PT': {
            language: 'Portuguese (Portugal)',
            translated: 'Português (Portugal)',
        },
        'ro': {
            language: 'Romanian',
            translated: 'Română',
        },
        'ru': {
            language: 'Russian',
            translated: 'Русский',
        },
        'sk': {
            language: 'Slovak',
            translated: 'Slovenčina',
        },
        'sl': {
            language: 'Slovenian',
            translated: 'Slovenščina',
        },
        'sr': {
            language: 'Serbian',
            translated: 'Srpski',
        },
        'sv': {
            language: 'Swedish',
            translated: 'Svenska',
        },
        'th': {
            language: 'Thai',
            translated: 'ไทย',
        },
        'tr': {
            language: 'Turkish',
            translated: 'Türkiye',
        },
        'uk': {
            language: 'Ukrainian',
            translated: 'Україна',
        },
        'vi': {
            language: 'Vietnamese',
            translated: 'Tiếng Việt',
        },
        'zh-CN': {
            language: 'Simplified Chinese',
            translated: '简体中文',
        },
        'zh-HK': {
            language: 'Traditional Chinese (Hong Kong)',
            translated: '繁體中文（香港）',
        },
        'zh-TW': {
            language: 'Traditional Chinese (Taiwan)',
            translated: '繁體中文（台灣）',
        },
    },
    partial: {
        ab: {
            language: 'Abkhaz',
            translated: 'Аҧсуа',
        },
        aa: {
            language: 'Afar',
            translated: 'Afar',
        },
        af: {
            language: 'Afrikaans',
            translated: 'Afrikaans',
            supportsAutoTranslate: true,
        },
        ak: {
            language: 'Akan',
            translated: 'Akan',
        },
        sq: {
            language: 'Albanian',
            translated: 'Shqip',
            supportsAutoTranslate: true,
        },
        am: {
            language: 'Amharic',
            translated: 'አማርኛ',
            supportsAutoTranslate: true,
        },
        an: {
            language: 'Aragonese',
            translated: 'Aragonés',
        },
        hy: {
            language: 'Armenian',
            translated: 'Հայերեն',
            supportsAutoTranslate: true,
        },
        as: {
            language: 'Assamese',
            translated: 'অসমীয়া',
            supportsAutoTranslate: true,
        },
        av: {
            language: 'Avaric',
            translated: 'авар мацӀ',
        },
        ae: {
            language: 'Avestan',
            translated: 'Avesta',
        },
        ay: {
            language: 'Aymara',
            translated: 'aymar aru',
        },
        az: {
            language: 'Azerbaijani',
            translated: 'azərbaycan dili',
        },
        bm: {
            language: 'Bambara',
            translated: 'bamanankan',
        },
        ba: {
            language: 'Bashkir',
            translated: 'Башҡорт теле',
            supportsAutoTranslate: true,
        },
        eu: {
            language: 'Basque',
            translated: 'euskara',
            supportsAutoTranslate: true,
        },
        be: {
            language: 'Belarusian',
            translated: 'Беларуская',
        },
        bn: {
            language: 'Bengali',
            translated: 'বাংলা',
        },
        bh: {
            language: 'Bihari',
            translated: 'भोजपुरी',
        },
        bi: {
            language: 'Bislama',
            translated: 'Bislama',
        },
        br: {
            language: 'Breton',
            translated: 'Brezhoneg',
        },
        my: {
            language: 'Burmese',
            translated: 'ဗမာစာ',
        },
        ch: {
            language: 'Chamorro',
            translated: 'Chamoru',
        },
        ce: {
            language: 'Chechen',
            translated: 'нохчийн мотт',
        },
        ny: {
            language: 'Chichewa',
            translated: 'chiCheŵa',
        },
        cu: {
            language: 'Church Slavic',
            translated: 'ѩзыкъ словѣньскъ',
        },
        cv: {
            language: 'Chuvash',
            translated: 'чӑваш чӗлхи',
        },
        kw: {
            language: 'Cornish',
            translated: 'Kernewek',
        },
        co: {
            language: 'Corsican',
            translated: 'corsu',
        },
        cr: {
            language: 'Cree',
            translated: 'ᓀᐦᐃᔭᐍᐏᐣ',
        },
        dv: {
            language: 'Divehi',
            translated: 'ދިވެހި',
            supportsAutoTranslate: true,
        },
        eo: {
            language: 'Esperanto',
            translated: 'Esperanto',
        },
        ee: {
            language: 'Ewe',
            translated: 'Ɛʋɛgbɛ',
        },
        fo: {
            language: 'Faroese',
            translated: 'føroyskt',
            supportsAutoTranslate: true,
        },
        fj: {
            language: 'Fijian',
            translated: 'Vosa Vakaviti',
        },
        ff: {
            language: 'Fulah',
            translated: 'Fulfulde',
        },
        gl: {
            language: 'Galician',
            translated: 'galego',
            supportsAutoTranslate: true,
        },
        ka: {
            language: 'Georgian',
            translated: 'ქართული',
            supportsAutoTranslate: true,
        },
        gn: {
            language: 'Guarani',
            translated: "Avañe'ẽ",
        },
        gu: {
            language: 'Gujarati',
            translated: 'ગુજરાતી',
            supportsAutoTranslate: true,
        },
        ht: {
            language: 'Haitian Creole',
            translated: 'Kreyòl Ayisyen',
            supportsAutoTranslate: true,
        },
        ha: {
            language: 'Hausa',
            translated: 'هَوُسَ',
            supportsAutoTranslate: true,
        },
        hz: {
            language: 'Herero',
            translated: 'Otjiherero',
        },
        hi: {
            language: 'Hindi',
            translated: 'हिन्दी',
        },
        ho: {
            language: 'Hiri Motu',
            translated: 'Hiri Motu',
        },
        is: {
            language: 'Icelandic',
            translated: 'Íslenska',
            supportsAutoTranslate: true,
        },
        io: {
            language: 'Ido',
            translated: 'Ido',
        },
        ig: {
            language: 'Igbo',
            translated: 'Asụsụ Igbo',
            supportsAutoTranslate: true,
        },
        ia: {
            language: 'Interlingua',
            translated: 'Interlingua',
        },
        ie: {
            language: 'Interlingue',
            translated: 'Interlingue',
        },
        iu: {
            language: 'Inuktitut',
            translated: 'ᐃᓄᒃᑎᑐᑦ',
            supportsAutoTranslate: true,
        },
        ip: {
            language: 'Inupiaq',
            translated: 'Iñupiaq',
        },
        ga: {
            language: 'Irish',
            translated: 'Gaeilge',
            supportsAutoTranslate: true,
        },
        jv: {
            language: 'Javanese',
            translated: 'ꦧꦱꦗꦮ',
        },
        kl: {
            language: 'Kalaallisut',
            translated: 'kalaallisut',
        },
        kn: {
            language: 'Kannada',
            translated: 'ಕನ್ನಡ',
            supportsAutoTranslate: true,
        },
        kr: {
            language: 'Kanuri',
            translated: 'Kanuri',
        },
        ks: {
            language: 'Kashmiri',
            translated: 'कश्मीरी',
            supportsAutoTranslate: true,
        },
        kk: {
            language: 'Kazakh',
            translated: 'қазақ тілі',
            supportsAutoTranslate: true,
        },
        km: {
            language: 'Khmer',
            translated: 'ខ្មែរ',
            supportsAutoTranslate: true,
        },
        ki: {
            language: 'Kikuyu',
            translated: 'Gĩkũyũ',
        },
        rw: {
            language: 'Kinyarwanda',
            translated: 'Kinyarwanda',
            supportsAutoTranslate: true,
        },
        rn: {
            language: 'Kirundi',
            translated: 'Ikirundi',
        },
        kv: {
            language: 'Komi',
            translated: 'коми кыв',
        },
        kg: {
            language: 'Kongo',
            translated: 'Kikongo',
        },
        ku: {
            language: 'Kurdish',
            translated: 'Kurdî',
            supportsAutoTranslate: true,
        },
        kj: {
            language: 'Kwanyama',
            translated: 'Kuanyama',
        },
        ky: {
            language: 'Kyrgyz',
            translated: 'Кыргызча',
        },
        lo: {
            language: 'Lao',
            translated: 'ພາສາລາວ',
            supportsAutoTranslate: true,
        },
        la: {
            language: 'Latin',
            translated: 'latine',
        },
        li: {
            language: 'Limburgish',
            translated: 'Limburgs',
        },
        ln: {
            language: 'Lingala',
            translated: 'Lingála',
        },
        lu: {
            language: 'Luba-Katanga',
            translated: 'Kiluba',
        },
        lg: {
            language: 'Luganda',
            translated: 'Luganda',
        },
        lb: {
            language: 'Luxembourgish',
            translated: 'Lëtzebuergesch',
        },
        mk: {
            language: 'Macedonian',
            translated: 'македонски јазик',
            supportsAutoTranslate: true,
        },
        mg: {
            language: 'Malagasy',
            translated: 'fiteny malagasy',
            supportsAutoTranslate: true,
        },
        ms: {
            language: 'Malay',
            translated: 'Bahasa Melayu',
            supportsAutoTranslate: true,
        },
        ml: {
            language: 'Malayalam',
            translated: 'മലയാളം',
            supportsAutoTranslate: true,
        },
        mt: {
            language: 'Maltese',
            translated: 'Malti',
            supportsAutoTranslate: true,
        },
        gv: {
            language: 'Manx',
            translated: 'Gailck',
        },
        mi: {
            language: 'Maori',
            translated: 'te reo Māori',
            supportsAutoTranslate: true,
        },
        mr: {
            language: 'Marathi',
            translated: 'मराठी',
            supportsAutoTranslate: true,
        },
        mh: {
            language: 'Marshallese',
            translated: 'Kajin M̧ajeļ',
        },
        mn: {
            language: 'Mongolian',
            translated: 'Монгол хэл',
        },
        na: {
            language: 'Nauru',
            translated: 'Ekakairũ Naoero',
        },
        nv: {
            language: 'Navajo',
            translated: 'Diné bizaad',
        },
        ng: {
            language: 'Ndonga',
            translated: 'Owambo',
        },
        ne: {
            language: 'Nepali',
            translated: 'नेपाली',
            supportsAutoTranslate: true,
        },
        nd: {
            language: 'North Ndebele',
            translated: 'isiNdebele',
        },
        se: {
            language: 'Northern Sami',
            translated: 'Davvisámegiella',
        },
        no: {
            language: 'Norwegian',
            translated: 'Norsk',
        },
        nn: {
            language: 'Norwegian Nynorsk',
            translated: 'Norsk nynorsk',
        },
        ii: {
            language: 'Nuosu',
            translated: 'ꆈꌠ꒿ Nuosuhxop',
        },
        oc: {
            language: 'Occitan',
            translated: 'occitan',
        },
        oj: {
            language: 'Ojibwe',
            translated: 'ᐊᓂᔑᓈᐯᒧᐎᓐ',
        },
        or: {
            language: 'Oriya',
            translated: 'ଓଡ଼ିଆ',
            supportsAutoTranslate: true,
        },
        om: {
            language: 'Oromo',
            translated: 'Afaan Oromoo',
        },
        os: {
            language: 'Ossetian',
            translated: 'ирон æвзаг',
        },
        pi: {
            language: 'Pali',
            translated: 'पाऴि',
        },
        pa: {
            language: 'Panjabi',
            translated: 'ਪੰਜਾਬੀ',
        },
        ps: {
            language: 'Pashto',
            translated: 'پښتو',
            supportsAutoTranslate: true,
        },
        fa: {
            language: 'Persian',
            translated: 'فارسی',
            supportsAutoTranslate: true,
        },
        qu: {
            language: 'Quechua',
            translated: 'Runa Simi',
        },
        rm: {
            language: 'Romansh',
            translated: 'rumantsch grischun',
        },
        sm: {
            language: 'Samoan',
            translated: "gagana fa'a Samoa",
            supportsAutoTranslate: true,
        },
        sg: {
            language: 'Sango',
            translated: 'yângâ tî sängö',
        },
        sa: {
            language: 'Sanskrit',
            translated: 'संस्कृतम्',
        },
        sc: {
            language: 'Sardinian',
            translated: 'sardu',
        },
        gd: {
            language: 'Scottish Gaelic',
            translated: 'Gàidhlig',
        },
        sn: {
            language: 'Shona',
            translated: 'chiShona',
        },
        sd: {
            language: 'Sindhi',
            translated: 'सिन्धी',
            supportsAutoTranslate: true,
        },
        si: {
            language: 'Sinhala',
            translated: 'සිංහල',
            supportsAutoTranslate: true,
        },
        so: {
            language: 'Somali',
            translated: 'Soomaaliga',
            supportsAutoTranslate: true,
        },
        nr: {
            language: 'South Ndebele',
            translated: 'isiNdebele',
        },
        st: {
            language: 'Southern Sotho',
            translated: 'Sesotho',
        },
        su: {
            language: 'Sundanese',
            translated: 'Basa Sunda',
        },
        sw: {
            language: 'Swahili',
            translated: 'Kiswahili',
            supportsAutoTranslate: true,
        },
        ss: {
            language: 'Swati',
            translated: 'SiSwati',
        },
        tl: {
            language: 'Tagalog',
            translated: 'Wikang Tagalog',
        },
        ty: {
            language: 'Tahitian',
            translated: 'Reo Tahiti',
            supportsAutoTranslate: true,
        },
        tg: {
            language: 'Tajik',
            translated: 'тоҷикӣ',
        },
        ta: {
            language: 'Tamil',
            translated: 'தமிழ்',
            supportsAutoTranslate: true,
        },
        tt: {
            language: 'Tatar',
            translated: 'татар теле',
            supportsAutoTranslate: true,
        },
        te: {
            language: 'Telugu',
            translated: 'తెలుగు',
            supportsAutoTranslate: true,
        },
        bo: {
            language: 'Tibetan',
            translated: 'བོད་ཡིག',
            supportsAutoTranslate: true,
        },
        ti: {
            language: 'Tigrinya',
            translated: 'ትግርኛ',
            supportsAutoTranslate: true,
        },
        to: {
            language: 'Tonga',
            translated: 'faka Tonga',
            supportsAutoTranslate: true,
        },
        ts: {
            language: 'Tsonga',
            translated: 'Xitsonga',
        },
        tn: {
            language: 'Tswana',
            translated: 'Setswana',
        },
        tk: {
            language: 'Turkmen',
            translated: 'Türkmen',
            supportsAutoTranslate: true,
        },
        tw: {
            language: 'Twi',
            translated: 'Twi',
        },
        ug: {
            language: 'Uighur',
            translated: 'Uyƣurqə',
        },
        ur: {
            language: 'Urdu',
            translated: 'اردو',
            supportsAutoTranslate: true,
        },
        uz: {
            language: 'Uzbek',
            translated: "O'zbek",
            supportsAutoTranslate: true,
        },
        ve: {
            language: 'Venda',
            translated: 'Tshivenḓa',
        },
        vo: {
            language: 'Volapük',
            translated: 'Volapük',
        },
        wa: {
            language: 'Walloon',
            translated: 'walon',
        },
        cy: {
            language: 'Welsh',
            translated: 'Cymraeg',
            supportsAutoTranslate: true,
        },
        fy: {
            language: 'Western Frisian',
            translated: 'Frysk',
        },
        wo: {
            language: 'Wolof',
            translated: 'Wollof',
        },
        xh: {
            language: 'Xhosa',
            translated: 'isiXhosa',
            supportsAutoTranslate: true,
        },
        yi: {
            language: 'Yiddish',
            translated: 'ייִדיש',
        },
        yo: {
            language: 'Yoruba',
            translated: 'Yorùbá',
            supportsAutoTranslate: true,
        },
        za: {
            language: 'Zhuang',
            translated: 'Saɯ cueŋƅ',
        },
        zu: {
            language: 'Zulu',
            translated: 'isiZulu',
            supportsAutoTranslate: true,
        },
    },
};

const instantAppsLanguageSwitcherCss = ":host{display:block;background-color:var(--calcite-color-foreground-1);color:var(--calcite-color-text-1);min-width:200px}:host calcite-dropdown{width:100%}:host calcite-button{--calcite-color-brand:var(--calcite-color-text-3);--calcite-color-brand-hover:var(--calcite-color-text-3)}";
const InstantAppsLanguageSwitcherStyle0 = instantAppsLanguageSwitcherCss;

const InstantAppsLanguageSwitcher$1 = /*@__PURE__*/ proxyCustomElement(class InstantAppsLanguageSwitcher extends HTMLElement {
    constructor() {
        super();
        this.__registerHost();
        this.__attachShadow();
        this.selectedLanguageUpdated = createEvent(this, "selectedLanguageUpdated", 7);
        this.icon = 'language';
        this.portalItem = undefined;
        this.view = undefined;
        this.locales = [];
        this.defaultLocale = undefined;
        this.selectedLanguage = null;
        this.calciteDropdownOverlayPositioning = 'absolute';
        this.messages = undefined;
        this.t9nData = null;
    }
    async componentWillLoad() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m;
        const [intl, WebMap, request] = await loadModules(['esri/intl', 'esri/WebMap', 'esri/request']);
        this.intl = intl;
        this.request = request;
        this.messages = await getMessages(document.createElement('instant-apps-language-translator'));
        try {
            this.portalItemResource = (await getPortalItemResource(this.portalItem));
            const t9nData = await fetchResourceData(this.portalItemResource);
            this.t9nData = t9nData !== null && t9nData !== void 0 ? t9nData : {};
        }
        catch (err) {
            this.t9nData = {};
            console.error('NO PORTAL ITEM RESOURCE AVAILABLE.');
        }
        finally {
            // Language that the app was configured in
            this.userLocale = this.defaultLocale;
            // Language from URL parameter
            const params = new URLSearchParams(window.location.search);
            const localeUrlParam = params.get('locale');
            const localeUrlFromParamExists = ((_c = (_b = (_a = this.locales) === null || _a === void 0 ? void 0 : _a.map(locale => locale === null || locale === void 0 ? void 0 : locale.locale)) === null || _b === void 0 ? void 0 : _b.filter(localeFlag => localeFlag === localeUrlParam)) === null || _c === void 0 ? void 0 : _c.length) > 0;
            // Browser's default language
            const defaultLangauge = getDefaultLanguage(intl, this.portalItem.portal);
            const localeFromDefaultLanguageExists = ((_f = (_e = (_d = this.locales) === null || _d === void 0 ? void 0 : _d.map(locale => locale === null || locale === void 0 ? void 0 : locale.locale)) === null || _e === void 0 ? void 0 : _e.filter(localeFlag => localeFlag === defaultLangauge)) === null || _f === void 0 ? void 0 : _f.length) > 0;
            this.selectedLanguage = localeUrlFromParamExists ? localeUrlParam : localeFromDefaultLanguageExists ? defaultLangauge : this.userLocale;
            const selectedLanguage = this.selectedLanguage;
            if (selectedLanguage !== this.userLocale) {
                this.calciteDropdownItemSelectCallback(selectedLanguage)();
                this.selectedLanguageUpdated.emit({ locale: selectedLanguage, data: (_h = (_g = this.t9nData) === null || _g === void 0 ? void 0 : _g[selectedLanguage]) !== null && _h !== void 0 ? _h : null });
            }
            if (this.view) {
                const webmap = this.view.map;
                this.defaultWebMapId = (_j = webmap === null || webmap === void 0 ? void 0 : webmap.portalItem) === null || _j === void 0 ? void 0 : _j.id;
                const translatedWebmap = (_m = (_l = (_k = this.locales) === null || _k === void 0 ? void 0 : _k.filter(localeItem => (localeItem === null || localeItem === void 0 ? void 0 : localeItem.webmap) && (localeItem === null || localeItem === void 0 ? void 0 : localeItem.webmap) !== this.defaultWebMapId && (localeItem === null || localeItem === void 0 ? void 0 : localeItem.locale) === this.selectedLanguage)) === null || _l === void 0 ? void 0 : _l[0]) === null || _m === void 0 ? void 0 : _m.webmap;
                if (translatedWebmap) {
                    this.view.map = new WebMap({
                        portalItem: {
                            id: translatedWebmap,
                        },
                    });
                }
            }
        }
    }
    render() {
        const trigger = this.renderTrigger();
        const dropdown = this.renderDropdownItems();
        const defaultLocale = this.renderDefaultLocale();
        return (h("calcite-dropdown", { key: 'df95d29b33dd667c2178cdfc1f32ad64266672dd', onCalciteDropdownBeforeOpen: () => (this.trigger.iconEnd = 'chevron-up'), onCalciteDropdownBeforeClose: () => (this.trigger.iconEnd = 'chevron-down'), "overlay-positioning": this.calciteDropdownOverlayPositioning, "width-scale": "m" }, trigger, defaultLocale, dropdown));
    }
    renderDefaultLocale() {
        const { userLocale } = this;
        return (h("calcite-dropdown-item", { key: `default-${userLocale}`, onCalciteDropdownItemSelect: this.calciteDropdownItemSelectCallback(userLocale), selected: this.selectedLanguage === this.userLocale }, this.getSelectedLanguageText(userLocale)));
    }
    renderTrigger() {
        return (h("calcite-button", { ref: node => (this.trigger = node), slot: "trigger", "icon-start": this.icon, "icon-end": "chevron-down", width: "full", appearance: "outline" }, this.getSelectedLanguageText(this.selectedLanguage)));
    }
    renderDropdownItems() {
        var _a, _b;
        return (_b = (_a = this.locales) === null || _a === void 0 ? void 0 : _a.map(localeItem => localeItem.locale)) === null || _b === void 0 ? void 0 : _b.map(translatedLanguage => this.renderDropdownItem(translatedLanguage));
    }
    renderDropdownItem(translatedLanguage) {
        const text = this.getSelectedLanguageText(translatedLanguage);
        const selected = translatedLanguage === this.selectedLanguage;
        return (h("calcite-dropdown-item", { key: translatedLanguage, selected: selected, onCalciteDropdownItemSelect: this.calciteDropdownItemSelectCallback(translatedLanguage) }, text));
    }
    calciteDropdownItemSelectCallback(translatedLanguage) {
        return async () => {
            var _a, _b, _c, _d, _e;
            this.selectedLanguage = translatedLanguage;
            const { intl, selectedLanguage, t9nData, userLocale } = this;
            const eventData = this.locales.filter(locale => locale.locale === selectedLanguage)[0];
            if (selectedLanguage !== userLocale)
                eventData['data'] = t9nData[translatedLanguage];
            const params = new URLSearchParams(window.location.search);
            const locale = calculateLocale(this.selectedLanguage, intl);
            intl.setLocale(locale);
            params.set('locale', locale);
            if (this.view) {
                const [WebMap] = await loadModules(['esri/WebMap']);
                const webmap = (_b = (_a = this.locales.filter(localeItem => localeItem.locale === selectedLanguage)) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.webmap;
                if (webmap) {
                    this.view.map = new WebMap({
                        portalItem: {
                            id: webmap,
                        },
                    });
                }
                else {
                    const currentMapId = (_e = (_d = (_c = this.view) === null || _c === void 0 ? void 0 : _c.map) === null || _d === void 0 ? void 0 : _d.portalItem) === null || _e === void 0 ? void 0 : _e.id;
                    if (currentMapId && this.defaultWebMapId !== currentMapId) {
                        this.view.map = new WebMap({
                            portalItem: {
                                id: this.defaultWebMapId,
                            },
                        });
                    }
                }
            }
            document.documentElement.setAttribute('lang', locale);
            const prefersRTL = this.intl.prefersRTL();
            if (prefersRTL) {
                document.documentElement.setAttribute('dir', 'rtl');
            }
            else {
                document.documentElement.setAttribute('dir', 'ltr');
            }
            window.history.replaceState({}, '', decodeURIComponent(`${window.location.pathname}?${params}`));
            this.selectedLanguageUpdated.emit(eventData);
        };
    }
    getSelectedLanguageText(translatedLanguage) {
        const partialSupportLocales = Object.keys(LANGUAGE_DATA.partial);
        const isPartial = partialSupportLocales.indexOf(translatedLanguage) !== -1;
        const type = isPartial ? 'partial' : 'full';
        const data = LANGUAGE_DATA[type];
        const { language, translated } = data[translatedLanguage];
        return `${language} - ${translated}`;
    }
    /**
     * Refreshes the component by fetching the latest translation data from the portal item resource.
     */
    async refresh() {
        try {
            const resource = (await getPortalItemResource(this.portalItem));
            const t9nData = await fetchResourceData(resource);
            this.t9nData = t9nData;
            const refreshedData = { locale: this.selectedLanguage, data: t9nData[this.selectedLanguage] };
            this.selectedLanguageUpdated.emit(refreshedData);
        }
        catch (_a) { }
    }
    get el() { return this; }
    static get style() { return InstantAppsLanguageSwitcherStyle0; }
}, [1, "instant-apps-language-switcher", {
        "icon": [1],
        "portalItem": [16],
        "view": [16],
        "locales": [16],
        "defaultLocale": [1, "default-locale"],
        "selectedLanguage": [1, "selected-language"],
        "calciteDropdownOverlayPositioning": [1, "calcite-dropdown-overlay-positioning"],
        "messages": [32],
        "t9nData": [32],
        "refresh": [64]
    }]);
function defineCustomElement$1() {
    if (typeof customElements === "undefined") {
        return;
    }
    const components = ["instant-apps-language-switcher", "instant-apps-ckeditor-wrapper", "instant-apps-language-translator", "instant-apps-language-translator-item", "instant-apps-language-translator-search"];
    components.forEach(tagName => { switch (tagName) {
        case "instant-apps-language-switcher":
            if (!customElements.get(tagName)) {
                customElements.define(tagName, InstantAppsLanguageSwitcher$1);
            }
            break;
        case "instant-apps-ckeditor-wrapper":
            if (!customElements.get(tagName)) {
                defineCustomElement$5();
            }
            break;
        case "instant-apps-language-translator":
            if (!customElements.get(tagName)) {
                defineCustomElement$4();
            }
            break;
        case "instant-apps-language-translator-item":
            if (!customElements.get(tagName)) {
                defineCustomElement$3();
            }
            break;
        case "instant-apps-language-translator-search":
            if (!customElements.get(tagName)) {
                defineCustomElement$2();
            }
            break;
    } });
}
defineCustomElement$1();

const InstantAppsLanguageSwitcher = InstantAppsLanguageSwitcher$1;
const defineCustomElement = defineCustomElement$1;

export { InstantAppsLanguageSwitcher, defineCustomElement };
