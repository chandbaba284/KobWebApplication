(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './compose-multiplatform-core-compose-runtime-runtime.js', './kotlin-kotlin-stdlib.js', './kobweb-frontend-kobweb-core.js', './kobweb-frontend-silk-foundation.js', './html-internal-html-core-runtime.js', './kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat.js', './kobweb-frontend-silk-widgets.js', './kobweb-frontend-silk-widgets-kobweb.js', './kobweb-common-kobwebx-frontmatter.js', './kobweb-frontend-kobwebx-markdown.js', './html-html-core.js', './kobweb-frontend-compose-html-ext.js', './kobweb-frontend-kobweb-silk.js', './projects-core-koin-core.js', './kobweb-frontend-kobweb-compose.js', './kotlinx-coroutines-core.js', './kobweb-frontend-browser-ext.js', './kotlinx-serialization-kotlinx-serialization-core.js', './ktor-ktor-client-core.js', './ktor-ktor-http.js', './ktor-ktor-utils.js', './ktor-ktor-client-content-negotiation.js', './kotlinx-serialization-kotlinx-serialization-json.js', './ktor-ktor-serialization-kotlinx-json.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./compose-multiplatform-core-compose-runtime-runtime.js'), require('./kotlin-kotlin-stdlib.js'), require('./kobweb-frontend-kobweb-core.js'), require('./kobweb-frontend-silk-foundation.js'), require('./html-internal-html-core-runtime.js'), require('./kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat.js'), require('./kobweb-frontend-silk-widgets.js'), require('./kobweb-frontend-silk-widgets-kobweb.js'), require('./kobweb-common-kobwebx-frontmatter.js'), require('./kobweb-frontend-kobwebx-markdown.js'), require('./html-html-core.js'), require('./kobweb-frontend-compose-html-ext.js'), require('./kobweb-frontend-kobweb-silk.js'), require('./projects-core-koin-core.js'), require('./kobweb-frontend-kobweb-compose.js'), require('./kotlinx-coroutines-core.js'), require('./kobweb-frontend-browser-ext.js'), require('./kotlinx-serialization-kotlinx-serialization-core.js'), require('./ktor-ktor-client-core.js'), require('./ktor-ktor-http.js'), require('./ktor-ktor-utils.js'), require('./ktor-ktor-client-content-negotiation.js'), require('./kotlinx-serialization-kotlinx-serialization-json.js'), require('./ktor-ktor-serialization-kotlinx-json.js'));
  else {
    if (typeof globalThis['compose-multiplatform-core-compose-runtime-runtime'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'compose-multiplatform-core-compose-runtime-runtime' was not found. Please, check whether 'compose-multiplatform-core-compose-runtime-runtime' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kobweb-frontend-kobweb-core'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kobweb-frontend-kobweb-core' was not found. Please, check whether 'kobweb-frontend-kobweb-core' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kobweb-frontend-silk-foundation'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kobweb-frontend-silk-foundation' was not found. Please, check whether 'kobweb-frontend-silk-foundation' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['html-internal-html-core-runtime'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'html-internal-html-core-runtime' was not found. Please, check whether 'html-internal-html-core-runtime' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat' was not found. Please, check whether 'kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kobweb-frontend-silk-widgets'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kobweb-frontend-silk-widgets' was not found. Please, check whether 'kobweb-frontend-silk-widgets' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kobweb-frontend-silk-widgets-kobweb'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kobweb-frontend-silk-widgets-kobweb' was not found. Please, check whether 'kobweb-frontend-silk-widgets-kobweb' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kobweb-common-kobwebx-frontmatter'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kobweb-common-kobwebx-frontmatter' was not found. Please, check whether 'kobweb-common-kobwebx-frontmatter' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kobweb-frontend-kobwebx-markdown'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kobweb-frontend-kobwebx-markdown' was not found. Please, check whether 'kobweb-frontend-kobwebx-markdown' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['html-html-core'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'html-html-core' was not found. Please, check whether 'html-html-core' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kobweb-frontend-compose-html-ext'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kobweb-frontend-compose-html-ext' was not found. Please, check whether 'kobweb-frontend-compose-html-ext' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kobweb-frontend-kobweb-silk'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kobweb-frontend-kobweb-silk' was not found. Please, check whether 'kobweb-frontend-kobweb-silk' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['projects-core-koin-core'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'projects-core-koin-core' was not found. Please, check whether 'projects-core-koin-core' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kobweb-frontend-kobweb-compose'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kobweb-frontend-kobweb-compose' was not found. Please, check whether 'kobweb-frontend-kobweb-compose' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kotlinx-coroutines-core'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kotlinx-coroutines-core' was not found. Please, check whether 'kotlinx-coroutines-core' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kobweb-frontend-browser-ext'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kobweb-frontend-browser-ext' was not found. Please, check whether 'kobweb-frontend-browser-ext' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-core'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kotlinx-serialization-kotlinx-serialization-core' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-core' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['ktor-ktor-client-core'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'ktor-ktor-client-core' was not found. Please, check whether 'ktor-ktor-client-core' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['ktor-ktor-http'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'ktor-ktor-http' was not found. Please, check whether 'ktor-ktor-http' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['ktor-ktor-utils'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'ktor-ktor-utils' was not found. Please, check whether 'ktor-ktor-utils' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['ktor-ktor-client-content-negotiation'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'ktor-ktor-client-content-negotiation' was not found. Please, check whether 'ktor-ktor-client-content-negotiation' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['kotlinx-serialization-kotlinx-serialization-json'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'kotlinx-serialization-kotlinx-serialization-json' was not found. Please, check whether 'kotlinx-serialization-kotlinx-serialization-json' is loaded prior to 'org.example.app:site'.");
    }
    if (typeof globalThis['ktor-ktor-serialization-kotlinx-json'] === 'undefined') {
      throw new Error("Error loading module 'org.example.app:site'. Its dependency 'ktor-ktor-serialization-kotlinx-json' was not found. Please, check whether 'ktor-ktor-serialization-kotlinx-json' is loaded prior to 'org.example.app:site'.");
    }
    globalThis['org.example.app:site'] = factory(typeof globalThis['org.example.app:site'] === 'undefined' ? {} : globalThis['org.example.app:site'], globalThis['compose-multiplatform-core-compose-runtime-runtime'], globalThis['kotlin-kotlin-stdlib'], globalThis['kobweb-frontend-kobweb-core'], globalThis['kobweb-frontend-silk-foundation'], globalThis['html-internal-html-core-runtime'], kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat, globalThis['kobweb-frontend-silk-widgets'], globalThis['kobweb-frontend-silk-widgets-kobweb'], globalThis['kobweb-common-kobwebx-frontmatter'], globalThis['kobweb-frontend-kobwebx-markdown'], globalThis['html-html-core'], globalThis['kobweb-frontend-compose-html-ext'], globalThis['kobweb-frontend-kobweb-silk'], globalThis['projects-core-koin-core'], globalThis['kobweb-frontend-kobweb-compose'], globalThis['kotlinx-coroutines-core'], globalThis['kobweb-frontend-browser-ext'], globalThis['kotlinx-serialization-kotlinx-serialization-core'], globalThis['ktor-ktor-client-core'], globalThis['ktor-ktor-http'], globalThis['ktor-ktor-utils'], globalThis['ktor-ktor-client-content-negotiation'], globalThis['kotlinx-serialization-kotlinx-serialization-json'], globalThis['ktor-ktor-serialization-kotlinx-json']);
  }
}(function (_, kotlin_org_jetbrains_compose_runtime_runtime, kotlin_kotlin, kotlin_com_varabyte_kobweb_kobweb_core, kotlin_com_varabyte_kobweb_silk_foundation, kotlin_org_jetbrains_compose_html_internal_html_core_runtime, kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat, kotlin_com_varabyte_kobweb_silk_widgets, kotlin_com_varabyte_kobweb_silk_widgets_kobweb, kotlin_com_varabyte_kobwebx_kobwebx_frontmatter, kotlin_com_varabyte_kobwebx_kobwebx_markdown, kotlin_org_jetbrains_compose_html_html_core, kotlin_com_varabyte_kobweb_compose_html_ext, kotlin_com_varabyte_kobweb_kobweb_silk, kotlin_io_insert_koin_koin_core, kotlin_com_varabyte_kobweb_kobweb_compose, kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core, kotlin_com_varabyte_kobweb_browser_ext, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core, kotlin_io_ktor_ktor_client_core, kotlin_io_ktor_ktor_http, kotlin_io_ktor_ktor_utils, kotlin_io_ktor_ktor_client_content_negotiation, kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json, kotlin_io_ktor_ktor_serialization_kotlinx_json) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var sourceInformationMarkerStart = kotlin_org_jetbrains_compose_runtime_runtime.$_$.z;
  var sourceInformationMarkerEnd = kotlin_org_jetbrains_compose_runtime_runtime.$_$.y;
  var toString = kotlin_kotlin.$_$.je;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.c2;
  var androidx_compose_runtime_ProvidedValue$stableprop_getter = kotlin_org_jetbrains_compose_runtime_runtime.$_$.q;
  var CompositionLocalProvider = kotlin_org_jetbrains_compose_runtime_runtime.$_$.d;
  var ensureNotNull = kotlin_kotlin.$_$.vj;
  var get_api = kotlin_com_varabyte_kobweb_kobweb_core.$_$.a;
  var AppGlobals_getInstance = kotlin_com_varabyte_kobweb_kobweb_core.$_$.k;
  var to = kotlin_kotlin.$_$.nk;
  var mapOf = kotlin_kotlin.$_$.i9;
  var Companion_getInstance = kotlin_com_varabyte_kobweb_kobweb_core.$_$.l;
  var Router = kotlin_com_varabyte_kobweb_kobweb_core.$_$.g;
  var initKobweb = kotlin_com_varabyte_kobweb_kobweb_core.$_$.c;
  var set_additionalSilkInitialization = kotlin_com_varabyte_kobweb_silk_foundation.$_$.d;
  var removePrefix = kotlin_kotlin.$_$.sg;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.w2;
  var charArrayOf = kotlin_kotlin.$_$.kc;
  var trimStart = kotlin_kotlin.$_$.ei;
  var remove = kotlin_com_varabyte_kobweb_kobweb_core.$_$.i;
  var UpdateHistoryMode_REPLACE_getInstance = kotlin_com_varabyte_kobweb_kobweb_core.$_$.j;
  var composableLambdaInstance = kotlin_org_jetbrains_compose_runtime_runtime.$_$.a;
  var renderComposable = kotlin_org_jetbrains_compose_html_internal_html_core_runtime.$_$.e;
  var rememberComposableLambda = kotlin_org_jetbrains_compose_runtime_runtime.$_$.b;
  var Companion_getInstance_0 = kotlin_org_jetbrains_compose_runtime_runtime.$_$.j1;
  var THROW_CCE = kotlin_kotlin.$_$.cj;
  var Unit_getInstance = kotlin_kotlin.$_$.o5;
  var com_varabyte_kobweb_core_PageContext$stableprop_getter = kotlin_com_varabyte_kobweb_kobweb_core.$_$.e;
  var DeferringHost = kotlin_com_varabyte_kobweb_silk_foundation.$_$.c;
  var protoOf = kotlin_kotlin.$_$.fe;
  var initMetadataForObject = kotlin_kotlin.$_$.gd;
  var updateChangedFlags = kotlin_org_jetbrains_compose_runtime_runtime.$_$.d1;
  var removeClass = kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat.$_$.d;
  var hasClass = kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat.$_$.c;
  var toString_0 = kotlin_kotlin.$_$.mk;
  var toInt = kotlin_kotlin.$_$.sh;
  var charSequenceLength = kotlin_kotlin.$_$.oc;
  var toBoolean = kotlin_kotlin.$_$.oh;
  var isBlank = kotlin_kotlin.$_$.fg;
  var VOID = kotlin_kotlin.$_$.h;
  var removeSuffix = kotlin_kotlin.$_$.tg;
  var initSilkWidgets = kotlin_com_varabyte_kobweb_silk_widgets.$_$.l;
  var initSilkWidgetsKobweb = kotlin_com_varabyte_kobweb_silk_widgets_kobweb.$_$.f;
  var com_varabyte_kobweb_navigation_Router$stableprop_getter = kotlin_com_varabyte_kobweb_kobweb_core.$_$.h;
  var compositionLocalOf = kotlin_org_jetbrains_compose_runtime_runtime.$_$.r;
  var Companion_getInstance_1 = kotlin_com_varabyte_kobwebx_kobwebx_frontmatter.$_$.a;
  var MarkdownContext = kotlin_com_varabyte_kobwebx_kobwebx_markdown.$_$.a;
  var getKClass = kotlin_kotlin.$_$.e;
  var H1 = kotlin_org_jetbrains_compose_html_html_core.$_$.i6;
  var P = kotlin_org_jetbrains_compose_html_html_core.$_$.q6;
  var HorizontalDivider = kotlin_com_varabyte_kobweb_silk_widgets.$_$.h;
  var H2 = kotlin_org_jetbrains_compose_html_html_core.$_$.j6;
  var H3 = kotlin_org_jetbrains_compose_html_html_core.$_$.k6;
  var H4 = kotlin_org_jetbrains_compose_html_html_core.$_$.l6;
  var Ul = kotlin_org_jetbrains_compose_html_html_core.$_$.v6;
  var Pre = kotlin_org_jetbrains_compose_html_html_core.$_$.p6;
  var Text = kotlin_org_jetbrains_compose_html_html_core.$_$.u6;
  var Code = kotlin_org_jetbrains_compose_html_html_core.$_$.e6;
  var GenericTag = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.e3;
  var Li = kotlin_org_jetbrains_compose_html_html_core.$_$.o6;
  var Em = kotlin_org_jetbrains_compose_html_html_core.$_$.h6;
  var Link = kotlin_com_varabyte_kobweb_silk_widgets_kobweb.$_$.c;
  var Companion_getInstance_2 = kotlin_com_varabyte_kobweb_silk_foundation.$_$.n2;
  var loadFromLocalStorage = kotlin_com_varabyte_kobweb_silk_foundation.$_$.w1;
  var get_systemPreference = kotlin_com_varabyte_kobweb_silk_foundation.$_$.z1;
  var registerStyleBase = kotlin_com_varabyte_kobweb_silk_foundation.$_$.e;
  var SilkApp = kotlin_com_varabyte_kobweb_kobweb_silk.$_$.a;
  var GlobalContext_getInstance = kotlin_io_insert_koin_koin_core.$_$.b;
  var Companion_getInstance_3 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.e4;
  var fillMaxHeight = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.g1;
  var Companion_getInstance_4 = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.m4;
  var scrollBehavior = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.x2;
  var CoroutineImpl = kotlin_kotlin.$_$.zb;
  var CoroutineScope = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.n1;
  var isInterface = kotlin_kotlin.$_$.pd;
  var saveToLocalStorage = kotlin_com_varabyte_kobweb_silk_foundation.$_$.x1;
  var initMetadataForLambda = kotlin_kotlin.$_$.fd;
  var LaunchedEffect = kotlin_org_jetbrains_compose_runtime_runtime.$_$.k;
  var get_SmoothColorStyle = kotlin_com_varabyte_kobweb_silk_widgets.$_$.m;
  var com_varabyte_kobweb_silk_style_CssStyle$stableprop_getter = kotlin_com_varabyte_kobweb_silk_foundation.$_$.g1;
  var toModifier = kotlin_com_varabyte_kobweb_silk_foundation.$_$.m1;
  var Surface = kotlin_com_varabyte_kobweb_silk_widgets.$_$.i;
  var SuspendFunction1 = kotlin_kotlin.$_$.ac;
  var KoinScopeComponent = kotlin_io_insert_koin_koin_core.$_$.g;
  var KoinPlatformTools_getInstance = kotlin_io_insert_koin_koin_core.$_$.d;
  var lazy = kotlin_kotlin.$_$.ak;
  var KProperty1 = kotlin_kotlin.$_$.af;
  var getPropertyCallableRef = kotlin_kotlin.$_$.yc;
  var getKoin = kotlin_io_insert_koin_koin_core.$_$.e;
  var KoinComponent = kotlin_io_insert_koin_koin_core.$_$.f;
  var get_HorizontalDividerStyle = kotlin_com_varabyte_kobweb_silk_widgets.$_$.g;
  var modifyStyleBase = kotlin_com_varabyte_kobweb_silk_foundation.$_$.d2;
  var get_cssRem = kotlin_org_jetbrains_compose_html_html_core.$_$.g4;
  var fontSize = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.l1;
  var Companion_getInstance_5 = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.n4;
  var textAlign = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.b3;
  var lineHeight = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.v1;
  var toPalette = kotlin_com_varabyte_kobweb_silk_foundation.$_$.s1;
  var get_color = kotlin_com_varabyte_kobweb_silk_widgets.$_$.q;
  var color = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.d1;
  var get_px = kotlin_org_jetbrains_compose_html_html_core.$_$.s5;
  var padding = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.s2;
  var get_percent = kotlin_org_jetbrains_compose_html_html_core.$_$.q5;
  var borderRadius = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.t;
  var ButtonVars_getInstance = kotlin_com_varabyte_kobweb_silk_widgets.$_$.t;
  var Colors_getInstance = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.w3;
  var setVariable = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.y2;
  var MediaFeature = kotlin_org_jetbrains_compose_html_html_core.$_$.v2;
  var fontFamily = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.k1;
  var fillMaxWidth = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.i1;
  var Companion_getInstance_6 = kotlin_com_varabyte_kobweb_silk_foundation.$_$.m2;
  var base = kotlin_com_varabyte_kobweb_silk_foundation.$_$.e1;
  var get_ButtonStyle = kotlin_com_varabyte_kobweb_silk_widgets.$_$.a;
  var addVariantBase = kotlin_com_varabyte_kobweb_silk_foundation.$_$.b1;
  var Companion_getInstance_7 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.v3;
  var initMetadataForClass = kotlin_kotlin.$_$.bd;
  var noWhenBranchMatchedException = kotlin_kotlin.$_$.ck;
  var set_background = kotlin_com_varabyte_kobweb_silk_widgets.$_$.p;
  var set_color = kotlin_com_varabyte_kobweb_silk_widgets.$_$.r;
  var get_markdown = kotlin_com_varabyte_kobwebx_kobwebx_markdown.$_$.b;
  var singleOrNull = kotlin_kotlin.$_$.ca;
  var IllegalArgumentException_init_$Create$ = kotlin_kotlin.$_$.w1;
  var toAttrs = kotlin_com_varabyte_kobweb_silk_foundation.$_$.j1;
  var Div = kotlin_org_jetbrains_compose_html_html_core.$_$.f6;
  var fillMaxSize = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.h1;
  var fontWeight = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.n1;
  var margin = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.d2;
  var margin_0 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.c2;
  var Companion_getInstance_8 = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.b4;
  var fontWeight_0 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.m1;
  var Companion_getInstance_9 = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.l4;
  var overflowWrap = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.n2;
  var Companion_getInstance_10 = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.k4;
  var Companion_getInstance_11 = kotlin_org_jetbrains_compose_html_html_core.$_$.l;
  var display = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.f1;
  var backgroundColor = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.p;
  var Companion_getInstance_12 = kotlin_org_jetbrains_compose_html_html_core.$_$.o;
  var border = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.v;
  var overflow = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.o2;
  var CssStyle = kotlin_com_varabyte_kobweb_silk_foundation.$_$.y;
  var maxWidth = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.e2;
  var toAttrs_0 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.r3;
  var Svg = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.c3;
  var getValue = kotlin_com_varabyte_kobweb_kobweb_core.$_$.b;
  var get_vh = kotlin_org_jetbrains_compose_html_html_core.$_$.y5;
  var minHeight = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.f2;
  var gridTemplateRows = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.s1;
  var Center_getInstance = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.a4;
  var com_varabyte_kobweb_compose_ui_Alignment_Center$stableprop_getter = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.l3;
  var Box = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.c;
  var padding_0 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.t2;
  var Stop = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.b3;
  var RadialGradient = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.a3;
  var _SvgId___init__impl__pmt7ru = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.s3;
  var Defs = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.w2;
  var Path = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.z2;
  var get_fr = kotlin_org_jetbrains_compose_html_html_core.$_$.o4;
  var gridRow = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.q1;
  var TopStart_getInstance = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.d4;
  var CenterHorizontally_getInstance = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.y3;
  var com_varabyte_kobweb_compose_ui_Alignment_CenterHorizontally$stableprop_getter = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.m3;
  var Column = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.d;
  var SpanText = kotlin_com_varabyte_kobweb_silk_foundation.$_$.a;
  var get_ColorVar = kotlin_com_varabyte_kobweb_silk_widgets.$_$.o;
  var get_UncoloredLinkVariant = kotlin_com_varabyte_kobweb_silk_widgets_kobweb.$_$.d;
  var com_varabyte_kobweb_silk_style_CssStyleVariant$stableprop_getter = kotlin_com_varabyte_kobweb_silk_foundation.$_$.h1;
  var Link_0 = kotlin_com_varabyte_kobweb_silk_widgets_kobweb.$_$.b;
  var Companion_getInstance_13 = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.s4;
  var whiteSpace = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.j3;
  var Span = kotlin_org_jetbrains_compose_html_html_core.$_$.r6;
  var padding_1 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.u2;
  var get_UndecoratedLinkVariant = kotlin_com_varabyte_kobweb_silk_widgets_kobweb.$_$.e;
  var Companion_getInstance_14 = kotlin_com_varabyte_kobweb_browser_ext.$_$.l;
  var PopupPlacement_BottomRight_getInstance = kotlin_com_varabyte_kobweb_silk_widgets.$_$.s;
  var Tooltip = kotlin_com_varabyte_kobweb_silk_widgets.$_$.k;
  var THROW_IAE = kotlin_kotlin.$_$.dj;
  var enumEntries = kotlin_kotlin.$_$.dc;
  var Enum = kotlin_kotlin.$_$.ri;
  var CenterVertically_getInstance = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.z3;
  var com_varabyte_kobweb_compose_ui_Alignment_CenterVertically$stableprop_getter = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.n3;
  var Row = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.e;
  var OverlayVars_getInstance = kotlin_com_varabyte_kobweb_silk_widgets.$_$.u;
  var onClick = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.j2;
  var Overlay = kotlin_com_varabyte_kobweb_silk_widgets.$_$.j;
  var HamburgerIcon = kotlin_com_varabyte_kobweb_silk_widgets.$_$.d;
  var CloseIcon = kotlin_com_varabyte_kobweb_silk_widgets.$_$.c;
  var height = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.t1;
  var Image = kotlin_com_varabyte_kobweb_silk_widgets_kobweb.$_$.a;
  var mutableStateOf = kotlin_org_jetbrains_compose_runtime_runtime.$_$.x;
  var KMutableProperty0 = kotlin_kotlin.$_$.xe;
  var getLocalDelegateReference = kotlin_kotlin.$_$.wc;
  var Spacer = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.f;
  var gap = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.o1;
  var Breakpoint_MD_getInstance = kotlin_com_varabyte_kobweb_silk_foundation.$_$.g2;
  var displayIfAtLeast = kotlin_com_varabyte_kobweb_silk_foundation.$_$.j;
  var displayUntil = kotlin_com_varabyte_kobweb_silk_foundation.$_$.k;
  var translateX = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.g3;
  var SunIcon = kotlin_com_varabyte_kobweb_silk_widgets.$_$.f;
  var MoonIcon = kotlin_com_varabyte_kobweb_silk_widgets.$_$.e;
  var padding_2 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.r2;
  var End_getInstance = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.b4;
  var com_varabyte_kobweb_compose_ui_Alignment_End$stableprop_getter = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.o3;
  var clamp = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.c;
  var width = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.k3;
  var CenterEnd_getInstance = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.x3;
  var get_ms = kotlin_org_jetbrains_compose_html_html_core.$_$.m5;
  var Companion_getInstance_15 = kotlin_org_jetbrains_compose_html_html_core.$_$.h;
  var Companion_getInstance_16 = kotlin_org_jetbrains_compose_html_html_core.$_$.f;
  var Companion_getInstance_17 = kotlin_org_jetbrains_compose_html_html_core.$_$.g;
  var com_varabyte_kobweb_silk_style_animation_Keyframes$stableprop_getter = kotlin_com_varabyte_kobweb_silk_foundation.$_$.g;
  var toAnimation = kotlin_com_varabyte_kobweb_silk_foundation.$_$.h;
  var animation = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.l;
  var borderRadius_0 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.s;
  var onAnimationEnd = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.i2;
  var Keyframes = kotlin_com_varabyte_kobweb_silk_foundation.$_$.f;
  var get_em = kotlin_org_jetbrains_compose_html_html_core.$_$.i4;
  var Button = kotlin_com_varabyte_kobweb_silk_widgets.$_$.b;
  var initMetadataForInterface = kotlin_kotlin.$_$.ed;
  var ArrayListSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.p1;
  var LazyThreadSafetyMode_PUBLICATION_getInstance = kotlin_kotlin.$_$.k;
  var initMetadataForCompanion = kotlin_kotlin.$_$.cd;
  var PluginGeneratedSerialDescriptor = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.w1;
  var UnknownFieldException_init_$Create$ = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.c;
  var IntSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.m;
  var typeParametersSerializers = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r1;
  var GeneratedSerializer = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.s1;
  var throwMissingFieldException = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.z1;
  var objectCreate = kotlin_kotlin.$_$.ee;
  var hashCode = kotlin_kotlin.$_$.ad;
  var equals = kotlin_kotlin.$_$.tc;
  var makeAssociatedObjectMapES5 = kotlin_kotlin.$_$.f;
  var SerializableWith = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.j2;
  var StringSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.n;
  var get_nullable = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.r;
  var BooleanSerializer_getInstance = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_core.$_$.l;
  var getStringHashCode = kotlin_kotlin.$_$.zc;
  var getBooleanHashCode = kotlin_kotlin.$_$.vc;
  var get_COROUTINE_SUSPENDED = kotlin_kotlin.$_$.jb;
  var initMetadataForCoroutine = kotlin_kotlin.$_$.dd;
  var HttpRequestBuilder = kotlin_io_ktor_ktor_client_core.$_$.g;
  var url = kotlin_io_ktor_ktor_client_core.$_$.i;
  var Companion_getInstance_18 = kotlin_io_ktor_ktor_http.$_$.f;
  var HttpStatement = kotlin_io_ktor_ktor_client_core.$_$.k;
  var JsType_getInstance = kotlin_io_ktor_ktor_utils.$_$.b;
  var arrayOf = kotlin_kotlin.$_$.qj;
  var createKType = kotlin_kotlin.$_$.b;
  var typeInfoImpl = kotlin_io_ktor_ktor_utils.$_$.k;
  var Companion_getInstance_19 = kotlin_io_insert_koin_koin_core.$_$.c;
  var Kind_Singleton_getInstance = kotlin_io_insert_koin_koin_core.$_$.a;
  var emptyList = kotlin_kotlin.$_$.f8;
  var HttpClient = kotlin_io_ktor_ktor_client_core.$_$.m;
  var BeanDefinition = kotlin_io_insert_koin_koin_core.$_$.h;
  var SingleInstanceFactory = kotlin_io_insert_koin_koin_core.$_$.j;
  var KoinDefinition = kotlin_io_insert_koin_koin_core.$_$.i;
  var Js_getInstance = kotlin_io_ktor_ktor_client_core.$_$.b;
  var HttpClient_0 = kotlin_io_ktor_ktor_client_core.$_$.l;
  var Plugin_getInstance = kotlin_io_ktor_ktor_client_content_negotiation.$_$.a;
  var Json = kotlin_org_jetbrains_kotlinx_kotlinx_serialization_json.$_$.a;
  var json = kotlin_io_ktor_ktor_serialization_kotlinx_json.$_$.a;
  var module_0 = kotlin_io_insert_koin_koin_core.$_$.k;
  var KProperty0 = kotlin_kotlin.$_$.ze;
  var gridItem = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.p1;
  var createCompositionCoroutineScope = kotlin_org_jetbrains_compose_runtime_runtime.$_$.s;
  var margin_1 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.b2;
  var boxShadow = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.y;
  var EmptyCoroutineContext_getInstance = kotlin_kotlin.$_$.t4;
  var launch = kotlin_org_jetbrains_kotlinx_kotlinx_coroutines_core.$_$.z1;
  var firstOrNull = kotlin_kotlin.$_$.m8;
  var StyleVariable = kotlin_com_varabyte_kobweb_compose_html_ext.$_$.h;
  var Color_getInstance = kotlin_org_jetbrains_compose_html_html_core.$_$.k;
  var Color = kotlin_org_jetbrains_compose_html_html_core.$_$.a3;
  var Img = kotlin_org_jetbrains_compose_html_html_core.$_$.n6;
  var overflow_0 = kotlin_com_varabyte_kobweb_kobweb_compose.$_$.p2;
  //endregion
  //region block: pre-declaration
  initMetadataForObject(ComposableSingletons$MainKt, 'ComposableSingletons$MainKt');
  initMetadataForObject(ComposableSingletons$AboutKt, 'ComposableSingletons$AboutKt');
  initMetadataForLambda(AppEntry$lambda$slambda, CoroutineImpl, [CoroutineImpl], [1]);
  initMetadataForObject(AppServices, 'AppServices', VOID, VOID, [KoinComponent]);
  initMetadataForClass(Brand, 'Brand', Brand);
  initMetadataForClass(SitePalette, 'SitePalette');
  initMetadataForObject(SitePalettes, 'SitePalettes');
  initMetadataForClass(PageLayoutData, 'PageLayoutData');
  initMetadataForLambda(PageLayout$slambda, CoroutineImpl, [CoroutineImpl], [1]);
  initMetadataForObject(ComposableSingletons$FooterKt, 'ComposableSingletons$FooterKt');
  initMetadataForClass(SideMenuState, 'SideMenuState', VOID, Enum);
  initMetadataForObject(ComposableSingletons$NavHeaderKt, 'ComposableSingletons$NavHeaderKt');
  initMetadataForInterface(MoviesRepository, 'MoviesRepository');
  initMetadataForCompanion(Companion);
  initMetadataForObject($serializer, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(MovieResponse, 'MovieResponse', VOID, VOID, VOID, VOID, VOID, makeAssociatedObjectMapES5([SerializableWith, $serializer_getInstance]));
  initMetadataForCompanion(Companion_0);
  initMetadataForObject($serializer_0, '$serializer', VOID, VOID, [GeneratedSerializer]);
  initMetadataForClass(Movie, 'Movie', VOID, VOID, VOID, VOID, VOID, makeAssociatedObjectMapES5([SerializableWith, $serializer_getInstance_0]));
  initMetadataForCoroutine($fetchPopularMoviesCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($topRatedMoviesCOROUTINE$, CoroutineImpl);
  function fetchPopularMovies$default(page, $completion, $super) {
    page = page === VOID ? 1 : page;
    return $super === VOID ? this.fetchPopularMovies_p22dpo_k$(page, $completion) : $super.fetchPopularMovies_p22dpo_k$.call(this, page, $completion);
  }
  function topRatedMovies$default(page, $completion, $super) {
    page = page === VOID ? 1 : page;
    return $super === VOID ? this.topRatedMovies_fbavzw_k$(page, $completion) : $super.topRatedMovies_fbavzw_k$.call(this, page, $completion);
  }
  initMetadataForInterface(MovieRepository, 'MovieRepository', VOID, VOID, VOID, [1]);
  initMetadataForClass(MovieRepositoryImpl, 'MovieRepositoryImpl', VOID, VOID, [MovieRepository], [1]);
  initMetadataForCoroutine($getPopularMoviesCOROUTINE$, CoroutineImpl);
  initMetadataForCoroutine($getTopRatedMoviesCOROUTINE$, CoroutineImpl);
  function getPopularMovies$default(page, $completion, $super) {
    page = page === VOID ? 1 : page;
    return $super === VOID ? this.getPopularMovies_miy3mj_k$(page, $completion) : $super.getPopularMovies_miy3mj_k$.call(this, page, $completion);
  }
  function getTopRatedMovies$default(page, $completion, $super) {
    page = page === VOID ? 1 : page;
    return $super === VOID ? this.getTopRatedMovies_l7ujvd_k$(page, $completion) : $super.getTopRatedMovies_l7ujvd_k$.call(this, page, $completion);
  }
  initMetadataForInterface(TmdbApi, 'TmdbApi', VOID, VOID, VOID, [1]);
  initMetadataForClass(TmdbApiImpl, 'TmdbApiImpl', VOID, VOID, [TmdbApi], [1]);
  initMetadataForLambda(HomePage$slambda$slambda, CoroutineImpl, [CoroutineImpl], [1]);
  initMetadataForLambda(HomePage$slambda, CoroutineImpl, [CoroutineImpl], [1]);
  //endregion
  function get_LayoutScopeLocal() {
    _init_properties_main_kt__ykjpl3();
    return LayoutScopeLocal;
  }
  var LayoutScopeLocal;
  function currentLayoutScope($composer, $changed) {
    _init_properties_main_kt__ykjpl3();
    var $composer_0 = $composer;
    // Inline function 'androidx.compose.runtime.CompositionLocal.current' call
    var this_0 = get_LayoutScopeLocal();
    var $composer_1 = $composer_0;
    sourceInformationMarkerStart($composer_1, 2023513938, 'CC(<get-current>):CompositionLocal.kt#9igjgp');
    var tmp0 = $composer_1.consume_ebzcrh_k$(this_0);
    sourceInformationMarkerEnd($composer_1);
    var tmp = tmp0;
    var tmp0_elvis_lhs = !(tmp == null) ? tmp : null;
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      var message = 'Unexpected between Page/Layout scope and the parent Layout which it is providing it. Please report this issue to the Kobweb developers.';
      throw IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    return tmp_0;
  }
  function provideLayoutScope(layoutScope, content, $composer, $changed) {
    _init_properties_main_kt__ykjpl3();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-268603817);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ((($changed & 8) === 0 ? $composer_0.changed_ga7h3f_k$(layoutScope) : $composer_0.changedInstance_s1wkiy_k$(layoutScope)) ? 4 : 2);
    if (($changed & 48) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(content) ? 32 : 16);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 19) === 18), $dirty & 1)) {
      CompositionLocalProvider(get_LayoutScopeLocal().provides_3agxel_k$(layoutScope), content, $composer_0, androidx_compose_runtime_ProvidedValue$stableprop_getter() | 112 & $dirty);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(provideLayoutScope$lambda(layoutScope, content, $changed));
    }
  }
  function forceReloadNow() {
    _init_properties_main_kt__ykjpl3();
    window.stop();
    window.location.reload();
  }
  function handleServerStatusEvents() {
    _init_properties_main_kt__ykjpl3();
    var status = ensureNotNull(document.getElementById('status'));
    var lastVersion = {_v: null};
    var shouldReload = {_v: false};
    // Inline function 'org.w3c.dom.get' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = status.children[0];
    var warningIcon = ensureNotNull(tmp$ret$1);
    // Inline function 'org.w3c.dom.get' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$3 = status.children[1];
    var spinnerIcon = ensureNotNull(tmp$ret$3);
    // Inline function 'org.w3c.dom.get' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$5 = status.children[2];
    var statusText = ensureNotNull(tmp$ret$5);
    status.addEventListener('transitionend', handleServerStatusEvents$lambda(status, shouldReload));
    // Inline function 'org.w3c.dom.EventSourceInit' call
    var o = {};
    o['withCredentials'] = true;
    var eventSource = new EventSource('/api/kobweb-status', o);
    eventSource.addEventListener('version', handleServerStatusEvents$lambda_0(lastVersion, status, shouldReload));
    eventSource.addEventListener('status', handleServerStatusEvents$lambda_1(warningIcon, spinnerIcon, statusText, status));
    eventSource.onerror = handleServerStatusEvents$lambda_2(eventSource);
  }
  function main() {
    _init_properties_main_kt__ykjpl3();
    handleServerStatusEvents();
    get_api(window).set_logOnError_wi584t_k$(true);
    AppGlobals_getInstance().initialize_8ufbf0_k$(mapOf(to('title', 'App')));
    Companion_getInstance().set_wjk6wo_k$('');
    var router = new Router();
    initKobweb(router, main$lambda);
    router.addRouteInterceptor_kgq7h7_k$(main$lambda_0);
    set_additionalSilkInitialization(main$lambda_1);
    router.tryRoutingTo$default_6oxk8k_k$(remove(Companion_getInstance(), '/' + trimStart(removePrefix(window.location.href, window.origin), charArrayOf([_Char___init__impl__6a9atx(47)]))), UpdateHistoryMode_REPLACE_getInstance());
    var root = ensureNotNull(document.getElementById('_kobweb-root'));
    while (!(root.firstChild == null)) {
      root.removeChild(ensureNotNull(root.firstChild));
    }
    renderComposable('_kobweb-root', ComposableLambda$invoke$ref_8(composableLambdaInstance(1108811911, true, main$lambda_2(router))));
  }
  function ComposableLambda$invoke$ref(p0) {
    return function (_this__u8e3s4, p0_0, p1, p2) {
      return p0.invoke_gk4tfu_k$(_this__u8e3s4, p0_0, p1, p2);
    };
  }
  function ComposableSingletons$MainKt$lambda$1498945258$lambda(pageCtx, pageMethod, $composer, $changed) {
    var $composer_0 = $composer;
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ((($changed & 8) === 0 ? $composer_0.changed_ga7h3f_k$(pageCtx) : $composer_0.changedInstance_s1wkiy_k$(pageCtx)) ? 4 : 2);
    if (($changed & 48) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(pageMethod) ? 32 : 16);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 147) === 146), $dirty & 1)) {
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(-1761814108, true, ComposableSingletons$MainKt$lambda$1498945258$lambda$lambda(pageMethod, pageCtx), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it = $composer_1.rememberedValue_4dg93v_k$();
      var tmp;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ComposableLambda$invoke$ref_0(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp0 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      MarkdownLayout(tmp0, $composer_0, 6);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableSingletons$MainKt$lambda$1498945258$lambda$lambda($pageMethod, $pageCtx) {
    return function ($composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
        tmp = $pageMethod($pageCtx, $composer_0, com_varabyte_kobweb_core_PageContext$stableprop_getter());
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_0(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function ComposableLambda$invoke$ref_1(p0) {
    return function (_this__u8e3s4, p0_0, p1, p2) {
      return p0.invoke_gk4tfu_k$(_this__u8e3s4, p0_0, p1, p2);
    };
  }
  function ComposableSingletons$MainKt$lambda$_1396482527$lambda_75hsrn(pageCtx, pageMethod, $composer, $changed) {
    var $composer_0 = $composer;
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ((($changed & 8) === 0 ? $composer_0.changed_ga7h3f_k$(pageCtx) : $composer_0.changedInstance_s1wkiy_k$(pageCtx)) ? 4 : 2);
    if (($changed & 48) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(pageMethod) ? 32 : 16);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 147) === 146), $dirty & 1)) {
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(605933002, true, ComposableSingletons$MainKt$lambda$_1396482527$lambda$lambda_v3zxsi(pageMethod, pageCtx), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it = $composer_1.rememberedValue_4dg93v_k$();
      var tmp;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ComposableLambda$invoke$ref_3(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp0 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      PageLayout(pageCtx, tmp0, $composer_0, 48 | com_varabyte_kobweb_core_PageContext$stableprop_getter() | 14 & $dirty);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableSingletons$MainKt$lambda$_1396482527$lambda$lambda$lambda_6ermrn($pageMethod, $pageCtx) {
    return function ($composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
        tmp = $pageMethod($pageCtx, $composer_0, com_varabyte_kobweb_core_PageContext$stableprop_getter());
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_2(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function ComposableSingletons$MainKt$lambda$_1396482527$lambda$lambda_v3zxsi($pageMethod, $pageCtx) {
    return function ($this$_org_example_app_components_layouts_PageLayout, $composer, $changed) {
      var $composer_0 = $composer;
      var $dirty = $changed;
      var tmp;
      if (($changed & 6) === 0) {
        $dirty = $dirty | ($composer_0.changed_ga7h3f_k$($this$_org_example_app_components_layouts_PageLayout) ? 4 : 2);
        tmp = Unit_getInstance();
      }
      var tmp_0;
      if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 19) === 18), $dirty & 1)) {
        // Inline function 'kotlin.run' call
        var dispatchReceiver = rememberComposableLambda(-1470159405, true, ComposableSingletons$MainKt$lambda$_1396482527$lambda$lambda$lambda_6ermrn($pageMethod, $pageCtx), $composer_0, 54);
        // Inline function 'androidx.compose.runtime.remember' call
        var $composer_1 = $composer_0;
        sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
        // Inline function 'androidx.compose.runtime.cache' call
        var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
        // Inline function 'kotlin.let' call
        var it = $composer_1.rememberedValue_4dg93v_k$();
        var tmp_1;
        if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value = ComposableLambda$invoke$ref_2(dispatchReceiver);
          $composer_1.updateRememberedValue_l1wh71_k$(value);
          tmp_1 = value;
        } else {
          tmp_1 = it;
        }
        var tmp_2 = tmp_1;
        var tmp0 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
        sourceInformationMarkerEnd($composer_1);
        provideLayoutScope($this$_org_example_app_components_layouts_PageLayout, tmp0, $composer_0, 48 | 14 & $dirty);
        tmp_0 = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp_0 = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_3(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableLambda$invoke$ref_4(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$MainKt$lambda$_521244896$lambda_jdp3wp(pageCtx, $composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
      HomePage($composer_0, 0);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_5(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$MainKt$lambda$_1474002729$lambda_4qld8c(pageCtx, $composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
      AboutPage($composer_0, 0);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_6(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$MainKt$lambda$854823496$lambda(it, $composer, $changed) {
    var $composer_0 = $composer;
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(it) ? 4 : 2);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 19) === 18), $dirty & 1)) {
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(-440954647, true, ComposableSingletons$MainKt$lambda$854823496$lambda$lambda(it), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it_0 = $composer_1.rememberedValue_4dg93v_k$();
      var tmp;
      if (invalid || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ComposableLambda$invoke$ref_7(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it_0;
      }
      var tmp_0 = tmp;
      var tmp0 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      DeferringHost(tmp0, $composer_0, 6);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableSingletons$MainKt$lambda$854823496$lambda$lambda($it) {
    return function ($composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
        tmp = $it($composer_0, 0);
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_7(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function ComposableSingletons$MainKt() {
    ComposableSingletons$MainKt_instance = this;
    var tmp = this;
    tmp.lambda$1498945258__1 = ComposableLambda$invoke$ref(composableLambdaInstance(1498945258, false, ComposableSingletons$MainKt$lambda$1498945258$lambda));
    var tmp_0 = this;
    tmp_0.lambda$_1396482527_ixh6ed_1 = ComposableLambda$invoke$ref_1(composableLambdaInstance(-1396482527, false, ComposableSingletons$MainKt$lambda$_1396482527$lambda_75hsrn));
    var tmp_1 = this;
    tmp_1.lambda$_521244896_pfstq1__1 = ComposableLambda$invoke$ref_4(composableLambdaInstance(-521244896, false, ComposableSingletons$MainKt$lambda$_521244896$lambda_jdp3wp));
    var tmp_2 = this;
    tmp_2.lambda$_1474002729_480lcs_1 = ComposableLambda$invoke$ref_5(composableLambdaInstance(-1474002729, false, ComposableSingletons$MainKt$lambda$_1474002729$lambda_4qld8c));
    var tmp_3 = this;
    tmp_3.lambda$854823496__1 = ComposableLambda$invoke$ref_6(composableLambdaInstance(854823496, false, ComposableSingletons$MainKt$lambda$854823496$lambda));
  }
  protoOf(ComposableSingletons$MainKt).get_lambda$1498945258_l486jo_k$ = function () {
    return this.lambda$1498945258__1;
  };
  protoOf(ComposableSingletons$MainKt).get_lambda$_1396482527_7sjdov_k$ = function () {
    return this.lambda$_1396482527_ixh6ed_1;
  };
  protoOf(ComposableSingletons$MainKt).get_lambda$_521244896_j0aauv_k$ = function () {
    return this.lambda$_521244896_pfstq1__1;
  };
  protoOf(ComposableSingletons$MainKt).get_lambda$_1474002729_2u5tw0_k$ = function () {
    return this.lambda$_1474002729_480lcs_1;
  };
  protoOf(ComposableSingletons$MainKt).get_lambda$854823496_rapkm2_k$ = function () {
    return this.lambda$854823496__1;
  };
  var ComposableSingletons$MainKt_instance;
  function ComposableSingletons$MainKt_getInstance() {
    if (ComposableSingletons$MainKt_instance == null)
      new ComposableSingletons$MainKt();
    return ComposableSingletons$MainKt_instance;
  }
  function LayoutScopeLocal$lambda() {
    _init_properties_main_kt__ykjpl3();
    return null;
  }
  function provideLayoutScope$lambda($layoutScope, $content, $$changed) {
    return function ($composer, $force) {
      provideLayoutScope($layoutScope, $content, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function handleServerStatusEvents$lambda($status, $shouldReload) {
    return function (it) {
      var tmp;
      if (hasClass($status, 'fade-out')) {
        removeClass($status, ['fade-out']);
        var tmp_0;
        if ($shouldReload._v) {
          forceReloadNow();
          tmp_0 = Unit_getInstance();
        }
        tmp = tmp_0;
      }
      return Unit_getInstance();
    };
  }
  function handleServerStatusEvents$lambda_0($lastVersion, $status, $shouldReload) {
    return function (evt) {
      var version = toInt(toString_0((evt instanceof MessageEvent ? evt : THROW_CCE()).data));
      var tmp;
      if ($lastVersion._v == null) {
        $lastVersion._v = version;
        tmp = Unit_getInstance();
      }
      var tmp_0;
      if (!($lastVersion._v === version)) {
        $lastVersion._v = version;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (document.hidden) {
          forceReloadNow();
          tmp_1 = Unit_getInstance();
        } else {
          // Inline function 'kotlin.text.isNotEmpty' call
          var this_0 = $status.className;
          if (charSequenceLength(this_0) > 0) {
            $shouldReload._v = true;
            tmp_1 = Unit_getInstance();
          } else {
            forceReloadNow();
            tmp_1 = Unit_getInstance();
          }
        }
        tmp_0 = tmp_1;
      }
      return Unit_getInstance();
    };
  }
  function handleServerStatusEvents$lambda_1($warningIcon, $spinnerIcon, $statusText, $status) {
    return function (evt) {
      var tmp = JSON;
      var values = tmp.parse(toString_0((evt instanceof MessageEvent ? evt : THROW_CCE()).data));
      var tmp_0 = values.text;
      var text = (!(tmp_0 == null) ? typeof tmp_0 === 'string' : false) ? tmp_0 : THROW_CCE();
      var tmp_1 = values.isError;
      var isError = toBoolean((!(tmp_1 == null) ? typeof tmp_1 === 'string' : false) ? tmp_1 : THROW_CCE());
      var tmp_2;
      // Inline function 'kotlin.text.isNotBlank' call
      if (!isBlank(text)) {
        $warningIcon.className = isError ? 'visible' : 'hidden';
        $spinnerIcon.className = isError ? 'hidden' : 'visible';
        $statusText.innerHTML = '<i>' + text + '<\/i>';
        $status.className = 'fade-in';
        tmp_2 = Unit_getInstance();
      } else {
        var tmp_3;
        if ($status.className === 'fade-in') {
          $status.className = 'fade-out';
          tmp_3 = Unit_getInstance();
        }
        tmp_2 = tmp_3;
      }
      return Unit_getInstance();
    };
  }
  function handleServerStatusEvents$lambda_2($eventSource) {
    return function (it) {
      $eventSource.close();
      return Unit_getInstance();
    };
  }
  function main$lambda(ctx) {
    _init_properties_main_kt__ykjpl3();
    var tmp = ctx.get_router_j3zccy_k$();
    tmp.registerLayout_p67cby_k$('org.example.app.components.layouts.MarkdownLayout', 'org.example.app.components.layouts.PageLayout', main$lambda$lambda, ComposableSingletons$MainKt_getInstance().lambda$1498945258__1);
    ctx.get_router_j3zccy_k$().registerLayout$default_45q2ls_k$('org.example.app.components.layouts.PageLayout', VOID, VOID, ComposableSingletons$MainKt_getInstance().lambda$_1396482527_ixh6ed_1);
    var tmp_0 = ctx.get_router_j3zccy_k$();
    tmp_0.register_7fiee8_k$('/', 'org.example.app.components.layouts.PageLayout', main$lambda$lambda_0, ComposableSingletons$MainKt_getInstance().lambda$_521244896_pfstq1__1);
    var tmp_1 = ctx.get_router_j3zccy_k$();
    tmp_1.register_7fiee8_k$('/about', 'org.example.app.components.layouts.MarkdownLayout', main$lambda$lambda_1, ComposableSingletons$MainKt_getInstance().lambda$_1474002729_480lcs_1);
    return Unit_getInstance();
  }
  function main$lambda$lambda(ctx) {
    _init_properties_main_kt__ykjpl3();
    initMarkdownLayout(ctx);
    return Unit_getInstance();
  }
  function main$lambda$lambda_0(ctx) {
    _init_properties_main_kt__ykjpl3();
    initHomePage(ctx);
    return Unit_getInstance();
  }
  function main$lambda$lambda_1(ctx) {
    _init_properties_main_kt__ykjpl3();
    initAboutPage(ctx);
    return Unit_getInstance();
  }
  function main$lambda_0($this$addRouteInterceptor) {
    _init_properties_main_kt__ykjpl3();
    $this$addRouteInterceptor.set_path_tgrnnc_k$(removeSuffix(removeSuffix($this$addRouteInterceptor.get_path_wos8ry_k$(), '.html'), '.htm'));
    return Unit_getInstance();
  }
  function main$lambda_1(ctx) {
    _init_properties_main_kt__ykjpl3();
    initSilkWidgets(ctx);
    initSilkWidgetsKobweb(ctx);
    ctx.get_theme_iz24rk_k$().registerStyle$default_qiw5ck_k$('headline-text', get_HeadlineTextStyle());
    ctx.get_theme_iz24rk_k$().registerStyle$default_qiw5ck_k$('subheadline-text', get_SubheadlineTextStyle());
    ctx.get_theme_iz24rk_k$().registerStyle$default_qiw5ck_k$('footer', get_FooterStyle());
    ctx.get_theme_iz24rk_k$().registerStyle$default_qiw5ck_k$('nav-header', get_NavHeaderStyle());
    ctx.get_theme_iz24rk_k$().registerStyle$default_qiw5ck_k$('markdown', get_MarkdownStyle());
    ctx.get_theme_iz24rk_k$().registerStyle$default_qiw5ck_k$('page-content', get_PageContentStyle());
    ctx.get_theme_iz24rk_k$().registerStyle$default_qiw5ck_k$('hero-container', get_HeroContainerStyle());
    ctx.get_theme_iz24rk_k$().registerStyle$default_qiw5ck_k$('home-grid', get_HomeGridStyle());
    ctx.get_theme_iz24rk_k$().registerStyle$default_qiw5ck_k$('home-grid-cell', get_HomeGridCellStyle());
    ctx.get_theme_iz24rk_k$().registerVariant$default_k7o5vi_k$('-circle', get_CircleButtonVariant());
    ctx.get_theme_iz24rk_k$().registerVariant$default_k7o5vi_k$('-uncolored', get_UncoloredButtonVariant());
    ctx.get_theme_iz24rk_k$().registerKeyframes_f5btlc_k$('side-menu-slide-in', get_SideMenuSlideInAnim());
    initSiteStyles(ctx);
    initColorMode(ctx);
    initStyles(ctx);
    initTheme(ctx);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_8(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function main$lambda$lambda_2($router) {
    return function ($composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
        $router.renderActivePage_fc13h0_k$(ComposableSingletons$MainKt_getInstance().lambda$854823496__1, $composer_0, 6 | com_varabyte_kobweb_navigation_Router$stableprop_getter() << 3, 0);
        tmp = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_9(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function main$lambda_2($router) {
    return function ($this$renderComposable, $composer, $changed) {
      var $composer_0 = $composer;
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(-1190994075, true, main$lambda$lambda_2($router), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it = $composer_1.rememberedValue_4dg93v_k$();
      var tmp;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ComposableLambda$invoke$ref_9(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp0 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      AppEntry(tmp0, $composer_0, 6);
      return Unit_getInstance();
    };
  }
  var properties_initialized_main_kt_ask6ij;
  function _init_properties_main_kt__ykjpl3() {
    if (!properties_initialized_main_kt_ask6ij) {
      properties_initialized_main_kt_ask6ij = true;
      LayoutScopeLocal = compositionLocalOf(VOID, LayoutScopeLocal$lambda);
    }
  }
  function mainWrapper() {
    main();
  }
  function initAboutPage(ctx) {
    var tmp0 = ctx.get_data_wokkxf_k$();
    var tmp = Companion_getInstance_1();
    // Inline function 'com.varabyte.kobweb.core.data.add' call
    var value = new MarkdownContext('About.md', tmp.Builder_3wn1q7_k$(initAboutPage$lambda));
    tmp0.set_wb2scb_k$(getKClass(MarkdownContext), value);
  }
  function AboutPage($composer, $changed) {
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-120633928);
    if ($composer_0.shouldExecute_4fplh_k$(!($changed === 0), $changed & 1)) {
      // Inline function 'androidx.compose.runtime.cache' call
      var this_0 = $composer_0;
      // Inline function 'kotlin.let' call
      var it = this_0.rememberedValue_4dg93v_k$();
      var tmp;
      if (false || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = AboutPage$lambda;
        this_0.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp$ret$3 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      H1(tmp$ret$3, ComposableSingletons$AboutKt_getInstance().lambda$_1984207531_qlhgoe_1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_863562666_uzcpfu_1, $composer_0, 48, 1);
      HorizontalDivider(null, null, $composer_0, 0, 3);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_1 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_0 = this_1.rememberedValue_4dg93v_k$();
      var tmp_1;
      if (false || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_0 = AboutPage$lambda_0;
        this_1.updateRememberedValue_l1wh71_k$(value_0);
        tmp_1 = value_0;
      } else {
        tmp_1 = it_0;
      }
      var tmp_2 = tmp_1;
      var tmp$ret$7 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
      H2(tmp$ret$7, ComposableSingletons$AboutKt_getInstance().lambda$1144063446__1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_407715891_xu2qio_1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_2 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_1 = this_2.rememberedValue_4dg93v_k$();
      var tmp_3;
      if (false || it_1 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_1 = AboutPage$lambda_1;
        this_2.updateRememberedValue_l1wh71_k$(value_1);
        tmp_3 = value_1;
      } else {
        tmp_3 = it_1;
      }
      var tmp_4 = tmp_3;
      var tmp$ret$11 = (tmp_4 == null ? true : !(tmp_4 == null)) ? tmp_4 : THROW_CCE();
      H3(tmp$ret$11, ComposableSingletons$AboutKt_getInstance().lambda$_22632873_yhy4b5__1, $composer_0, 54, 0);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_3 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_2 = this_3.rememberedValue_4dg93v_k$();
      var tmp_5;
      if (false || it_2 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_2 = AboutPage$lambda_2;
        this_3.updateRememberedValue_l1wh71_k$(value_2);
        tmp_5 = value_2;
      } else {
        tmp_5 = it_2;
      }
      var tmp_6 = tmp_5;
      var tmp$ret$15 = (tmp_6 == null ? true : !(tmp_6 == null)) ? tmp_6 : THROW_CCE();
      H4(tmp$ret$15, ComposableSingletons$AboutKt_getInstance().lambda$_1189329192_fj0t1b_1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_1574412210_nrd903__1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_4 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_3 = this_4.rememberedValue_4dg93v_k$();
      var tmp_7;
      if (false || it_3 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_3 = AboutPage$lambda_3;
        this_4.updateRememberedValue_l1wh71_k$(value_3);
        tmp_7 = value_3;
      } else {
        tmp_7 = it_3;
      }
      var tmp_8 = tmp_7;
      var tmp$ret$19 = (tmp_8 == null ? true : !(tmp_8 == null)) ? tmp_8 : THROW_CCE();
      H4(tmp$ret$19, ComposableSingletons$AboutKt_getInstance().lambda$63265231__1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$1553858767__1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_5 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_4 = this_5.rememberedValue_4dg93v_k$();
      var tmp_9;
      if (false || it_4 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_4 = AboutPage$lambda_4;
        this_5.updateRememberedValue_l1wh71_k$(value_4);
        tmp_9 = value_4;
      } else {
        tmp_9 = it_4;
      }
      var tmp_10 = tmp_9;
      var tmp$ret$23 = (tmp_10 == null ? true : !(tmp_10 == null)) ? tmp_10 : THROW_CCE();
      H4(tmp$ret$23, ComposableSingletons$AboutKt_getInstance().lambda$_1103431088_lgm9ch_1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$387162448__1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_6 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_5 = this_6.rememberedValue_4dg93v_k$();
      var tmp_11;
      if (false || it_5 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_5 = AboutPage$lambda_5;
        this_6.updateRememberedValue_l1wh71_k$(value_5);
        tmp_11 = value_5;
      } else {
        tmp_11 = it_5;
      }
      var tmp_12 = tmp_11;
      var tmp$ret$27 = (tmp_12 == null ? true : !(tmp_12 == null)) ? tmp_12 : THROW_CCE();
      H4(tmp$ret$27, ComposableSingletons$AboutKt_getInstance().lambda$2024839889__1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_779533871_zdhyl6__1, $composer_0, 48, 1);
      Ul(null, ComposableSingletons$AboutKt_getInstance().lambda$167972387__1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_7 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_6 = this_7.rememberedValue_4dg93v_k$();
      var tmp_13;
      if (false || it_6 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_6 = AboutPage$lambda_6;
        this_7.updateRememberedValue_l1wh71_k$(value_6);
        tmp_13 = value_6;
      } else {
        tmp_13 = it_6;
      }
      var tmp_14 = tmp_13;
      var tmp$ret$31 = (tmp_14 == null ? true : !(tmp_14 == null)) ? tmp_14 : THROW_CCE();
      H4(tmp$ret$31, ComposableSingletons$AboutKt_getInstance().lambda$858143570__1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_1946230190_bqf0wj_1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_8 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_7 = this_8.rememberedValue_4dg93v_k$();
      var tmp_15;
      if (false || it_7 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_7 = AboutPage$lambda_7;
        this_8.updateRememberedValue_l1wh71_k$(value_7);
        tmp_15 = value_7;
      } else {
        tmp_15 = it_7;
      }
      var tmp_16 = tmp_15;
      var tmp$ret$35 = (tmp_16 == null ? true : !(tmp_16 == null)) ? tmp_16 : THROW_CCE();
      H4(tmp$ret$35, ComposableSingletons$AboutKt_getInstance().lambda$_308552749_9uhk9h_1, $composer_0, 54, 0);
      Ul(null, ComposableSingletons$AboutKt_getInstance().lambda$_1239975334_qh15is_1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_9 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_8 = this_9.rememberedValue_4dg93v_k$();
      var tmp_17;
      if (false || it_8 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_8 = AboutPage$lambda_8;
        this_9.updateRememberedValue_l1wh71_k$(value_8);
        tmp_17 = value_8;
      } else {
        tmp_17 = it_8;
      }
      var tmp_18 = tmp_17;
      var tmp$ret$39 = (tmp_18 == null ? true : !(tmp_18 == null)) ? tmp_18 : THROW_CCE();
      H3(tmp$ret$39, ComposableSingletons$AboutKt_getInstance().lambda$271963534__1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$1182040787__1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_10 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_9 = this_10.rememberedValue_4dg93v_k$();
      var tmp_19;
      if (false || it_9 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_9 = AboutPage$lambda_9;
        this_10.updateRememberedValue_l1wh71_k$(value_9);
        tmp_19 = value_9;
      } else {
        tmp_19 = it_9;
      }
      var tmp_20 = tmp_19;
      var tmp$ret$43 = (tmp_20 == null ? true : !(tmp_20 == null)) ? tmp_20 : THROW_CCE();
      H4(tmp$ret$43, ComposableSingletons$AboutKt_getInstance().lambda$_1475249068_jwtmjw_1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$15344468__1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_11 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_10 = this_11.rememberedValue_4dg93v_k$();
      var tmp_21;
      if (false || it_10 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_10 = AboutPage$lambda_10;
        this_11.updateRememberedValue_l1wh71_k$(value_10);
        tmp_21 = value_10;
      } else {
        tmp_21 = it_10;
      }
      var tmp_22 = tmp_21;
      var tmp$ret$47 = (tmp_22 == null ? true : !(tmp_22 == null)) ? tmp_22 : THROW_CCE();
      H4(tmp$ret$47, ComposableSingletons$AboutKt_getInstance().lambda$1653021909__1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_1151351851_6a7x3j_1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_12 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_11 = this_12.rememberedValue_4dg93v_k$();
      var tmp_23;
      if (false || it_11 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_11 = AboutPage$lambda_11;
        this_12.updateRememberedValue_l1wh71_k$(value_11);
        tmp_23 = value_11;
      } else {
        tmp_23 = it_11;
      }
      var tmp_24 = tmp_23;
      var tmp$ret$51 = (tmp_24 == null ? true : !(tmp_24 == null)) ? tmp_24 : THROW_CCE();
      H4(tmp$ret$51, ComposableSingletons$AboutKt_getInstance().lambda$486325590__1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_1149041355_9uj263__1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_13 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_12 = this_13.rememberedValue_4dg93v_k$();
      var tmp_25;
      if (false || it_12 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_12 = AboutPage$lambda_12;
        this_13.updateRememberedValue_l1wh71_k$(value_12);
        tmp_25 = value_12;
      } else {
        tmp_25 = it_12;
      }
      var tmp_26 = tmp_25;
      var tmp$ret$55 = (tmp_26 == null ? true : !(tmp_26 == null)) ? tmp_26 : THROW_CCE();
      H2(tmp$ret$55, ComposableSingletons$AboutKt_getInstance().lambda$480661837__1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$1979229622__1, $composer_0, 48, 1);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$812533303__1, $composer_0, 48, 1);
      Pre(null, ComposableSingletons$AboutKt_getInstance().lambda$893371593__1, $composer_0, 48, 1);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_354163016_mcajft_1, $composer_0, 48, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      var this_14 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_13 = this_14.rememberedValue_4dg93v_k$();
      var tmp_27;
      if (false || it_13 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_13 = AboutPage$lambda_13;
        this_14.updateRememberedValue_l1wh71_k$(value_13);
        tmp_27 = value_13;
      } else {
        tmp_27 = it_13;
      }
      var tmp_28 = tmp_27;
      var tmp$ret$59 = (tmp_28 == null ? true : !(tmp_28 == null)) ? tmp_28 : THROW_CCE();
      H2(tmp$ret$59, ComposableSingletons$AboutKt_getInstance().lambda$_686034482_n25vbz_1, $composer_0, 54, 0);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_1520859335_bj8fmd_1, $composer_0, 48, 1);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$1607411642__1, $composer_0, 48, 1);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$440715323__1, $composer_0, 48, 1);
      Pre(null, ComposableSingletons$AboutKt_getInstance().lambda$83959680__1, $composer_0, 48, 1);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_725980996_n4zqhd_1, $composer_0, 48, 1);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$_1892677315_d2nnov_1, $composer_0, 48, 1);
      Pre(null, ComposableSingletons$AboutKt_getInstance().lambda$_1082736639_ffw91x_1, $composer_0, 48, 1);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$1235593662__1, $composer_0, 48, 1);
      P(null, ComposableSingletons$AboutKt_getInstance().lambda$1338078420__1, $composer_0, 48, 1);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(AboutPage$lambda_14($changed));
    }
  }
  function ComposableLambda$invoke$ref_10(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1984207531$lambda_793xmo($this$H1, $composer, $changed) {
    var $composer_0 = $composer;
    Text('About this template', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_11(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_863562666$lambda_vkmlfm($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('This template is intended to both demonstrate some fundamentals of the Kobweb framework and act a starting point you can build your own site from.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_12(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$1144063446$lambda($this$H2, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Learn', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_13(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_407715891$lambda_xfzv3s($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text("If this is your first time using Kobweb, please open this site's project in an IDE and take a few minutes to look around the code.", $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_14(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_22632873$lambda_pt0lep($this$H3, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Files', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_15(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1189329192$lambda_mhq1mb($this$H4, $composer, $changed) {
    var $composer_0 = $composer;
    Text('AppEntry.kt', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_16(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1156226033$lambda_k4t57n($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('@App', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_17(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1574412210$lambda_f9ktwf($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('This file declares a method that is an entry point for all pages on your site. You can rename the file and the method if you like. Kobweb searches for a single method at compile time annotated with ', $composer_0, 6);
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_1156226033_4fyj6d_1, $composer_0, 48, 1);
    Text('.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_18(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$63265231$lambda($this$H4, $composer, $changed) {
    var $composer_0 = $composer;
    Text('AppStyles.kt', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_19(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$1553858767$lambda($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('An example of declaring generally useful styles that can be used anywhere across the whole site. Otherwise, you normally declare styles close to the widget that uses them.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_20(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1103431088$lambda_esrfr7($this$H4, $composer, $changed) {
    var $composer_0 = $composer;
    Text('SiteTheme.kt', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_21(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$387162448$lambda($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('An example of how to define some site-specific colors, effectively extending the palette provided by Silk.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_22(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$2024839889$lambda($this$H4, $composer, $changed) {
    var $composer_0 = $composer;
    Text('components/', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_23(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_779533871$lambda_j4pnky($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('By convention, Kobweb codebases organize reusable site components under this folder. Within it, you have:', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_24(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1547501133$lambda_8jub30($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('layouts/', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_25(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1253383182$lambda_ndryw2($this$Li, $composer, $changed) {
    var $composer_0 = $composer;
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_1547501133_5ajeky_1, $composer_0, 48, 1);
    GenericTag('br', null, null, $composer_0, 54, 4);
    Text(' Represents top-level organization for pages', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_26(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1068102756$lambda_i46d14($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('sections/', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_27(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1888593381$lambda_xuoq4a($this$Li, $composer, $changed) {
    var $composer_0 = $composer;
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_1068102756_c38uuu_1, $composer_0, 48, 1);
    GenericTag('br', null, null, $composer_0, 54, 4);
    Text(' Areas of content that appear across multiple pages (such as nav bars and footers)', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_28(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$13705531$lambda($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('widgets/', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_29(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_806785094$lambda_2h44rh($this$Li, $composer, $changed) {
    var $composer_0 = $composer;
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$13705531__1, $composer_0, 48, 1);
    GenericTag('br', null, null, $composer_0, 54, 4);
    Text(' Home for low-level UI pieces that you can use around your site', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_30(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$167972387$lambda($this$Ul, $composer, $changed) {
    var $composer_0 = $composer;
    Li(null, ComposableSingletons$AboutKt_getInstance().lambda$_1253383182_6ruut0__1, $composer_0, 48, 1);
    Li(null, ComposableSingletons$AboutKt_getInstance().lambda$_1888593381_pb12do_1, $composer_0, 48, 1);
    Li(null, ComposableSingletons$AboutKt_getInstance().lambda$_806785094_pwulq3__1, $composer_0, 48, 1);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_31(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$858143570$lambda($this$H4, $composer, $changed) {
    var $composer_0 = $composer;
    Text('pages/', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_32(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1528044013$lambda_s1bmxe($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('@Composable', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_33(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$690882826$lambda($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('@Page', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_34(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_132798645$lambda_njdt1j($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('resources/markdown', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_35(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1946230190$lambda_iwqddx($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Any ', $composer_0, 6);
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_1528044013_v1tr8c_1, $composer_0, 48, 1);
    Text(' under this folder additionally tagged with ', $composer_0, 6);
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$690882826__1, $composer_0, 48, 1);
    Text(' will have a route generated for it automatically. Defining a page outside of this folder will be flagged as an error by the Kobweb Gradle plugin at compile time. Note that additional pages (like this one!) might live under the ', $composer_0, 6);
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_132798645_1zihy7__1, $composer_0, 48, 1);
    Text(' folder.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_36(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_308552749$lambda_v572xf($this$H4, $composer, $changed) {
    var $composer_0 = $composer;
    Text('resources/', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_37(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_542586390$lambda_ayzsdq($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('public', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_38(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1363077015$lambda_jagisb($this$Li, $composer, $changed) {
    var $composer_0 = $composer;
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_542586390_mnwfja_1, $composer_0, 48, 1);
    GenericTag('br', null, null, $composer_0, 54, 4);
    Text(' If you want to host any media on your site (such as an icon, an image, text configuration files, movies, fonts, etc.), you should put it under this folder.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_39(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$597753235$lambda($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('markdown', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_40(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1914722222$lambda_tsijaw($this$Li, $composer, $changed) {
    var $composer_0 = $composer;
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$597753235__1, $composer_0, 48, 1);
    GenericTag('br', null, null, $composer_0, 54, 4);
    Text(' Any markdown discovered in here by Kobweb at compile time will be converted into pages on your site.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_41(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1239975334$lambda_x9tc56($this$Ul, $composer, $changed) {
    var $composer_0 = $composer;
    Li(null, ComposableSingletons$AboutKt_getInstance().lambda$_1363077015_99yj9p_1, $composer_0, 48, 1);
    Li(null, ComposableSingletons$AboutKt_getInstance().lambda$_1914722222_upfatm_1, $composer_0, 48, 1);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_42(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$271963534$lambda($this$H3, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Classes', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_43(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$1182040787$lambda($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('The Kobweb and Silk APIs introduce a lot of powerful concepts. Here are some of the most important ones to know about which you can find used throughout this template.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_44(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1475249068$lambda_mkykjm($this$H4, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Modifier', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_45(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$433530645$lambda($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Modifier', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_46(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$15344468$lambda($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Kobweb introduces the ', $composer_0, 6);
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$433530645__1, $composer_0, 48, 1);
    Text(' keyword that Android developers will recognize from the Jetpack Compose API. In a webdev context, this is used for setting CSS styles and html attributes on elements in the page.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_47(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$1653021909$lambda($this$H4, $composer, $changed) {
    var $composer_0 = $composer;
    Text('CssStyle', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_48(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_733165674$lambda_swwu72($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('CssStyle', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_49(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1151351851$lambda_2dmb1f($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Traditional HTML pages use CSS to style their UI. In Kobweb, these styles can be declared using the ', $composer_0, 6);
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_733165674_rhj9jq_1, $composer_0, 48, 1);
    Text(' class in a Kotlin-idiomatic way. You can find examples of style blocks used throughout the template.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_50(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$486325590$lambda($this$H4, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Keyframes', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_51(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1070171756$lambda_cjb2c9($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Keyframes', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_52(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1002916483$lambda_mx7ve4($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('CssStyle', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_53(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_767238308$lambda_k0lu58($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Modifier.animation(YourKeyframes.toAnimation(...))', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_54(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1149041355$lambda_l9kgq5($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('You can create animations by declaring keyframes for them, using ', $composer_0, 6);
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_1070171756_5dcyq3__1, $composer_0, 48, 1);
    Text(' blocks to define them (similar to declaring ', $composer_0, 6);
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_1002916483_w0k9dq_1, $composer_0, 48, 1);
    Text(' style blocks). Once defined, call ', $composer_0, 6);
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_767238308_nxuq8k_1, $composer_0, 48, 1);
    Text(' to reference them.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_55(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$480661837$lambda($this$H2, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Starting Point', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_56(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1098683078$lambda_5lakps($this$Em, $composer, $changed) {
    var $composer_0 = $composer;
    Text('About', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_57(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$1979229622$lambda($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('This template aims to create some generally useful pieces that most sites will want to use. Making your own site could be as easy as deleting this ', $composer_0, 6);
    Em(null, ComposableSingletons$AboutKt_getInstance().lambda$_1098683078_u0n6mm_1, $composer_0, 48, 1);
    Text(" page and working from there. However, you are welcome to modify or delete anything you find in the template that you don't plan to use in your final site.", $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_58(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$812533303$lambda($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text("If instead you'd like to start from scratch, you can run", $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_59(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$1311557770$lambda($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('$ kobweb create app/empty\n', $composer_0, 0);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_60(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$893371593$lambda($this$Pre, $composer, $changed) {
    var $composer_0 = $composer;
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$1311557770__1, $composer_0, 48, 1);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_61(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_354163016$lambda_626gw1($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('which will create a new project with nothing inside of it except for a minimal, skeletal structure.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_62(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_686034482$lambda_d16g93($this$H2, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Export and Deploy', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_63(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1520859335$lambda_v7ha71($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text("When you are ready to share your site with the world, you'll want to export it first. This will create a production snapshot of your site.", $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_64(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1470501058$lambda_ot0acl($this$Em, $composer, $changed) {
    var $composer_0 = $composer;
    Text('static layout', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_65(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$332658151$lambda($this$Em, $composer, $changed) {
    var $composer_0 = $composer;
    Text('full stack', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_66(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_569598676$lambda_px0jwf($composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
      Text('read more about these choices here', $composer_0, 6);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_67(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$1607411642$lambda($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('There are two flavors of Kobweb sites: ', $composer_0, 6);
    Em(null, ComposableSingletons$AboutKt_getInstance().lambda$_1470501058_iwquax_1, $composer_0, 48, 1);
    Text(' and ', $composer_0, 6);
    Em(null, ComposableSingletons$AboutKt_getInstance().lambda$332658151__1, $composer_0, 48, 1);
    Text('. You can ', $composer_0, 6);
    Link('https://kobweb.varabyte.com/docs/concepts/foundation/exporting#static-layout-vs-full-stack-sites', null, null, null, null, null, null, ComposableSingletons$AboutKt_getInstance().lambda$_569598676_4bih1z_1, $composer_0, 12582918, 126);
    Text('.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_68(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$440715323$lambda($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('For most sites, a static layout site is what you want, so to do that, return to the command line and run:', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_69(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1766050047$lambda_9wdgpc($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('$ kobweb export --layout static\n', $composer_0, 0);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_70(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$83959680$lambda($this$Pre, $composer, $changed) {
    var $composer_0 = $composer;
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_1766050047_dtbrsy_1, $composer_0, 48, 1);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_71(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_647111397$lambda_vf1927($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('.kobweb/site', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_72(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_725980996$lambda_idspo9($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('After that runs for a little while, your production site should be generated! You can find the files under the ', $composer_0, 6);
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$_647111397_ituq4p_1, $composer_0, 48, 1);
    Text(' folder.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_73(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1892677315$lambda_ld88hp($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('Test it locally by running:', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_74(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$1362220930$lambda($this$Code, $composer, $changed) {
    var $composer_0 = $composer;
    Text('$ kobweb run --layout static --env prod\n', $composer_0, 0);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_75(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_1082736639$lambda_fzuc65($this$Pre, $composer, $changed) {
    var $composer_0 = $composer;
    Code(null, ComposableSingletons$AboutKt_getInstance().lambda$1362220930__1, $composer_0, 48, 1);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_76(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$1235593662$lambda($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text("If you're satisfied, you can upload your site files to the static website host provider of your choice. Each provider has its own instructions for how it discovers your files, so please refer to their documentation.", $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_77(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function ComposableSingletons$AboutKt$lambda$_838931898$lambda_uaj6uz($composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
      Text('read this blog post', $composer_0, 6);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_78(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$AboutKt$lambda$1338078420$lambda($this$P, $composer, $changed) {
    var $composer_0 = $composer;
    Text('You can ', $composer_0, 6);
    Link('https://bitspittle.dev/blog/2022/staticdeploy', null, null, null, null, null, null, ComposableSingletons$AboutKt_getInstance().lambda$_838931898_jqz7ql_1, $composer_0, 12582918, 126);
    Text(' for some concrete examples of exporting a Kobweb site to two popular static website hosting providers.', $composer_0, 6);
    return Unit_getInstance();
  }
  function ComposableSingletons$AboutKt() {
    ComposableSingletons$AboutKt_instance = this;
    var tmp = this;
    tmp.lambda$_1984207531_qlhgoe_1 = ComposableLambda$invoke$ref_10(composableLambdaInstance(-1984207531, false, ComposableSingletons$AboutKt$lambda$_1984207531$lambda_793xmo));
    var tmp_0 = this;
    tmp_0.lambda$_863562666_uzcpfu_1 = ComposableLambda$invoke$ref_11(composableLambdaInstance(-863562666, false, ComposableSingletons$AboutKt$lambda$_863562666$lambda_vkmlfm));
    var tmp_1 = this;
    tmp_1.lambda$1144063446__1 = ComposableLambda$invoke$ref_12(composableLambdaInstance(1144063446, false, ComposableSingletons$AboutKt$lambda$1144063446$lambda));
    var tmp_2 = this;
    tmp_2.lambda$_407715891_xu2qio_1 = ComposableLambda$invoke$ref_13(composableLambdaInstance(-407715891, false, ComposableSingletons$AboutKt$lambda$_407715891$lambda_xfzv3s));
    var tmp_3 = this;
    tmp_3.lambda$_22632873_yhy4b5__1 = ComposableLambda$invoke$ref_14(composableLambdaInstance(-22632873, false, ComposableSingletons$AboutKt$lambda$_22632873$lambda_pt0lep));
    var tmp_4 = this;
    tmp_4.lambda$_1189329192_fj0t1b_1 = ComposableLambda$invoke$ref_15(composableLambdaInstance(-1189329192, false, ComposableSingletons$AboutKt$lambda$_1189329192$lambda_mhq1mb));
    var tmp_5 = this;
    tmp_5.lambda$_1156226033_4fyj6d_1 = ComposableLambda$invoke$ref_16(composableLambdaInstance(-1156226033, false, ComposableSingletons$AboutKt$lambda$_1156226033$lambda_k4t57n));
    var tmp_6 = this;
    tmp_6.lambda$_1574412210_nrd903__1 = ComposableLambda$invoke$ref_17(composableLambdaInstance(-1574412210, false, ComposableSingletons$AboutKt$lambda$_1574412210$lambda_f9ktwf));
    var tmp_7 = this;
    tmp_7.lambda$63265231__1 = ComposableLambda$invoke$ref_18(composableLambdaInstance(63265231, false, ComposableSingletons$AboutKt$lambda$63265231$lambda));
    var tmp_8 = this;
    tmp_8.lambda$1553858767__1 = ComposableLambda$invoke$ref_19(composableLambdaInstance(1553858767, false, ComposableSingletons$AboutKt$lambda$1553858767$lambda));
    var tmp_9 = this;
    tmp_9.lambda$_1103431088_lgm9ch_1 = ComposableLambda$invoke$ref_20(composableLambdaInstance(-1103431088, false, ComposableSingletons$AboutKt$lambda$_1103431088$lambda_esrfr7));
    var tmp_10 = this;
    tmp_10.lambda$387162448__1 = ComposableLambda$invoke$ref_21(composableLambdaInstance(387162448, false, ComposableSingletons$AboutKt$lambda$387162448$lambda));
    var tmp_11 = this;
    tmp_11.lambda$2024839889__1 = ComposableLambda$invoke$ref_22(composableLambdaInstance(2024839889, false, ComposableSingletons$AboutKt$lambda$2024839889$lambda));
    var tmp_12 = this;
    tmp_12.lambda$_779533871_zdhyl6__1 = ComposableLambda$invoke$ref_23(composableLambdaInstance(-779533871, false, ComposableSingletons$AboutKt$lambda$_779533871$lambda_j4pnky));
    var tmp_13 = this;
    tmp_13.lambda$_1547501133_5ajeky_1 = ComposableLambda$invoke$ref_24(composableLambdaInstance(-1547501133, false, ComposableSingletons$AboutKt$lambda$_1547501133$lambda_8jub30));
    var tmp_14 = this;
    tmp_14.lambda$_1253383182_6ruut0__1 = ComposableLambda$invoke$ref_25(composableLambdaInstance(-1253383182, false, ComposableSingletons$AboutKt$lambda$_1253383182$lambda_ndryw2));
    var tmp_15 = this;
    tmp_15.lambda$_1068102756_c38uuu_1 = ComposableLambda$invoke$ref_26(composableLambdaInstance(-1068102756, false, ComposableSingletons$AboutKt$lambda$_1068102756$lambda_i46d14));
    var tmp_16 = this;
    tmp_16.lambda$_1888593381_pb12do_1 = ComposableLambda$invoke$ref_27(composableLambdaInstance(-1888593381, false, ComposableSingletons$AboutKt$lambda$_1888593381$lambda_xuoq4a));
    var tmp_17 = this;
    tmp_17.lambda$13705531__1 = ComposableLambda$invoke$ref_28(composableLambdaInstance(13705531, false, ComposableSingletons$AboutKt$lambda$13705531$lambda));
    var tmp_18 = this;
    tmp_18.lambda$_806785094_pwulq3__1 = ComposableLambda$invoke$ref_29(composableLambdaInstance(-806785094, false, ComposableSingletons$AboutKt$lambda$_806785094$lambda_2h44rh));
    var tmp_19 = this;
    tmp_19.lambda$167972387__1 = ComposableLambda$invoke$ref_30(composableLambdaInstance(167972387, false, ComposableSingletons$AboutKt$lambda$167972387$lambda));
    var tmp_20 = this;
    tmp_20.lambda$858143570__1 = ComposableLambda$invoke$ref_31(composableLambdaInstance(858143570, false, ComposableSingletons$AboutKt$lambda$858143570$lambda));
    var tmp_21 = this;
    tmp_21.lambda$_1528044013_v1tr8c_1 = ComposableLambda$invoke$ref_32(composableLambdaInstance(-1528044013, false, ComposableSingletons$AboutKt$lambda$_1528044013$lambda_s1bmxe));
    var tmp_22 = this;
    tmp_22.lambda$690882826__1 = ComposableLambda$invoke$ref_33(composableLambdaInstance(690882826, false, ComposableSingletons$AboutKt$lambda$690882826$lambda));
    var tmp_23 = this;
    tmp_23.lambda$_132798645_1zihy7__1 = ComposableLambda$invoke$ref_34(composableLambdaInstance(-132798645, false, ComposableSingletons$AboutKt$lambda$_132798645$lambda_njdt1j));
    var tmp_24 = this;
    tmp_24.lambda$_1946230190_bqf0wj_1 = ComposableLambda$invoke$ref_35(composableLambdaInstance(-1946230190, false, ComposableSingletons$AboutKt$lambda$_1946230190$lambda_iwqddx));
    var tmp_25 = this;
    tmp_25.lambda$_308552749_9uhk9h_1 = ComposableLambda$invoke$ref_36(composableLambdaInstance(-308552749, false, ComposableSingletons$AboutKt$lambda$_308552749$lambda_v572xf));
    var tmp_26 = this;
    tmp_26.lambda$_542586390_mnwfja_1 = ComposableLambda$invoke$ref_37(composableLambdaInstance(-542586390, false, ComposableSingletons$AboutKt$lambda$_542586390$lambda_ayzsdq));
    var tmp_27 = this;
    tmp_27.lambda$_1363077015_99yj9p_1 = ComposableLambda$invoke$ref_38(composableLambdaInstance(-1363077015, false, ComposableSingletons$AboutKt$lambda$_1363077015$lambda_jagisb));
    var tmp_28 = this;
    tmp_28.lambda$597753235__1 = ComposableLambda$invoke$ref_39(composableLambdaInstance(597753235, false, ComposableSingletons$AboutKt$lambda$597753235$lambda));
    var tmp_29 = this;
    tmp_29.lambda$_1914722222_upfatm_1 = ComposableLambda$invoke$ref_40(composableLambdaInstance(-1914722222, false, ComposableSingletons$AboutKt$lambda$_1914722222$lambda_tsijaw));
    var tmp_30 = this;
    tmp_30.lambda$_1239975334_qh15is_1 = ComposableLambda$invoke$ref_41(composableLambdaInstance(-1239975334, false, ComposableSingletons$AboutKt$lambda$_1239975334$lambda_x9tc56));
    var tmp_31 = this;
    tmp_31.lambda$271963534__1 = ComposableLambda$invoke$ref_42(composableLambdaInstance(271963534, false, ComposableSingletons$AboutKt$lambda$271963534$lambda));
    var tmp_32 = this;
    tmp_32.lambda$1182040787__1 = ComposableLambda$invoke$ref_43(composableLambdaInstance(1182040787, false, ComposableSingletons$AboutKt$lambda$1182040787$lambda));
    var tmp_33 = this;
    tmp_33.lambda$_1475249068_jwtmjw_1 = ComposableLambda$invoke$ref_44(composableLambdaInstance(-1475249068, false, ComposableSingletons$AboutKt$lambda$_1475249068$lambda_mkykjm));
    var tmp_34 = this;
    tmp_34.lambda$433530645__1 = ComposableLambda$invoke$ref_45(composableLambdaInstance(433530645, false, ComposableSingletons$AboutKt$lambda$433530645$lambda));
    var tmp_35 = this;
    tmp_35.lambda$15344468__1 = ComposableLambda$invoke$ref_46(composableLambdaInstance(15344468, false, ComposableSingletons$AboutKt$lambda$15344468$lambda));
    var tmp_36 = this;
    tmp_36.lambda$1653021909__1 = ComposableLambda$invoke$ref_47(composableLambdaInstance(1653021909, false, ComposableSingletons$AboutKt$lambda$1653021909$lambda));
    var tmp_37 = this;
    tmp_37.lambda$_733165674_rhj9jq_1 = ComposableLambda$invoke$ref_48(composableLambdaInstance(-733165674, false, ComposableSingletons$AboutKt$lambda$_733165674$lambda_swwu72));
    var tmp_38 = this;
    tmp_38.lambda$_1151351851_6a7x3j_1 = ComposableLambda$invoke$ref_49(composableLambdaInstance(-1151351851, false, ComposableSingletons$AboutKt$lambda$_1151351851$lambda_2dmb1f));
    var tmp_39 = this;
    tmp_39.lambda$486325590__1 = ComposableLambda$invoke$ref_50(composableLambdaInstance(486325590, false, ComposableSingletons$AboutKt$lambda$486325590$lambda));
    var tmp_40 = this;
    tmp_40.lambda$_1070171756_5dcyq3__1 = ComposableLambda$invoke$ref_51(composableLambdaInstance(-1070171756, false, ComposableSingletons$AboutKt$lambda$_1070171756$lambda_cjb2c9));
    var tmp_41 = this;
    tmp_41.lambda$_1002916483_w0k9dq_1 = ComposableLambda$invoke$ref_52(composableLambdaInstance(-1002916483, false, ComposableSingletons$AboutKt$lambda$_1002916483$lambda_mx7ve4));
    var tmp_42 = this;
    tmp_42.lambda$_767238308_nxuq8k_1 = ComposableLambda$invoke$ref_53(composableLambdaInstance(-767238308, false, ComposableSingletons$AboutKt$lambda$_767238308$lambda_k0lu58));
    var tmp_43 = this;
    tmp_43.lambda$_1149041355_9uj263__1 = ComposableLambda$invoke$ref_54(composableLambdaInstance(-1149041355, false, ComposableSingletons$AboutKt$lambda$_1149041355$lambda_l9kgq5));
    var tmp_44 = this;
    tmp_44.lambda$480661837__1 = ComposableLambda$invoke$ref_55(composableLambdaInstance(480661837, false, ComposableSingletons$AboutKt$lambda$480661837$lambda));
    var tmp_45 = this;
    tmp_45.lambda$_1098683078_u0n6mm_1 = ComposableLambda$invoke$ref_56(composableLambdaInstance(-1098683078, false, ComposableSingletons$AboutKt$lambda$_1098683078$lambda_5lakps));
    var tmp_46 = this;
    tmp_46.lambda$1979229622__1 = ComposableLambda$invoke$ref_57(composableLambdaInstance(1979229622, false, ComposableSingletons$AboutKt$lambda$1979229622$lambda));
    var tmp_47 = this;
    tmp_47.lambda$812533303__1 = ComposableLambda$invoke$ref_58(composableLambdaInstance(812533303, false, ComposableSingletons$AboutKt$lambda$812533303$lambda));
    var tmp_48 = this;
    tmp_48.lambda$1311557770__1 = ComposableLambda$invoke$ref_59(composableLambdaInstance(1311557770, false, ComposableSingletons$AboutKt$lambda$1311557770$lambda));
    var tmp_49 = this;
    tmp_49.lambda$893371593__1 = ComposableLambda$invoke$ref_60(composableLambdaInstance(893371593, false, ComposableSingletons$AboutKt$lambda$893371593$lambda));
    var tmp_50 = this;
    tmp_50.lambda$_354163016_mcajft_1 = ComposableLambda$invoke$ref_61(composableLambdaInstance(-354163016, false, ComposableSingletons$AboutKt$lambda$_354163016$lambda_626gw1));
    var tmp_51 = this;
    tmp_51.lambda$_686034482_n25vbz_1 = ComposableLambda$invoke$ref_62(composableLambdaInstance(-686034482, false, ComposableSingletons$AboutKt$lambda$_686034482$lambda_d16g93));
    var tmp_52 = this;
    tmp_52.lambda$_1520859335_bj8fmd_1 = ComposableLambda$invoke$ref_63(composableLambdaInstance(-1520859335, false, ComposableSingletons$AboutKt$lambda$_1520859335$lambda_v7ha71));
    var tmp_53 = this;
    tmp_53.lambda$_1470501058_iwquax_1 = ComposableLambda$invoke$ref_64(composableLambdaInstance(-1470501058, false, ComposableSingletons$AboutKt$lambda$_1470501058$lambda_ot0acl));
    var tmp_54 = this;
    tmp_54.lambda$332658151__1 = ComposableLambda$invoke$ref_65(composableLambdaInstance(332658151, false, ComposableSingletons$AboutKt$lambda$332658151$lambda));
    var tmp_55 = this;
    tmp_55.lambda$_569598676_4bih1z_1 = ComposableLambda$invoke$ref_66(composableLambdaInstance(-569598676, false, ComposableSingletons$AboutKt$lambda$_569598676$lambda_px0jwf));
    var tmp_56 = this;
    tmp_56.lambda$1607411642__1 = ComposableLambda$invoke$ref_67(composableLambdaInstance(1607411642, false, ComposableSingletons$AboutKt$lambda$1607411642$lambda));
    var tmp_57 = this;
    tmp_57.lambda$440715323__1 = ComposableLambda$invoke$ref_68(composableLambdaInstance(440715323, false, ComposableSingletons$AboutKt$lambda$440715323$lambda));
    var tmp_58 = this;
    tmp_58.lambda$_1766050047_dtbrsy_1 = ComposableLambda$invoke$ref_69(composableLambdaInstance(-1766050047, false, ComposableSingletons$AboutKt$lambda$_1766050047$lambda_9wdgpc));
    var tmp_59 = this;
    tmp_59.lambda$83959680__1 = ComposableLambda$invoke$ref_70(composableLambdaInstance(83959680, false, ComposableSingletons$AboutKt$lambda$83959680$lambda));
    var tmp_60 = this;
    tmp_60.lambda$_647111397_ituq4p_1 = ComposableLambda$invoke$ref_71(composableLambdaInstance(-647111397, false, ComposableSingletons$AboutKt$lambda$_647111397$lambda_vf1927));
    var tmp_61 = this;
    tmp_61.lambda$_725980996_n4zqhd_1 = ComposableLambda$invoke$ref_72(composableLambdaInstance(-725980996, false, ComposableSingletons$AboutKt$lambda$_725980996$lambda_idspo9));
    var tmp_62 = this;
    tmp_62.lambda$_1892677315_d2nnov_1 = ComposableLambda$invoke$ref_73(composableLambdaInstance(-1892677315, false, ComposableSingletons$AboutKt$lambda$_1892677315$lambda_ld88hp));
    var tmp_63 = this;
    tmp_63.lambda$1362220930__1 = ComposableLambda$invoke$ref_74(composableLambdaInstance(1362220930, false, ComposableSingletons$AboutKt$lambda$1362220930$lambda));
    var tmp_64 = this;
    tmp_64.lambda$_1082736639_ffw91x_1 = ComposableLambda$invoke$ref_75(composableLambdaInstance(-1082736639, false, ComposableSingletons$AboutKt$lambda$_1082736639$lambda_fzuc65));
    var tmp_65 = this;
    tmp_65.lambda$1235593662__1 = ComposableLambda$invoke$ref_76(composableLambdaInstance(1235593662, false, ComposableSingletons$AboutKt$lambda$1235593662$lambda));
    var tmp_66 = this;
    tmp_66.lambda$_838931898_jqz7ql_1 = ComposableLambda$invoke$ref_77(composableLambdaInstance(-838931898, false, ComposableSingletons$AboutKt$lambda$_838931898$lambda_uaj6uz));
    var tmp_67 = this;
    tmp_67.lambda$1338078420__1 = ComposableLambda$invoke$ref_78(composableLambdaInstance(1338078420, false, ComposableSingletons$AboutKt$lambda$1338078420$lambda));
  }
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1984207531_dldtwi_k$ = function () {
    return this.lambda$_1984207531_qlhgoe_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_863562666_ygddzg_k$ = function () {
    return this.lambda$_863562666_uzcpfu_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$1144063446_pfvypk_k$ = function () {
    return this.lambda$1144063446__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_407715891_75bkea_k$ = function () {
    return this.lambda$_407715891_xu2qio_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_22632873_s35oil_k$ = function () {
    return this.lambda$_22632873_yhy4b5__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1189329192_pgje45_k$ = function () {
    return this.lambda$_1189329192_fj0t1b_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1156226033_39dee7_k$ = function () {
    return this.lambda$_1156226033_4fyj6d_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1574412210_7wkkgv_k$ = function () {
    return this.lambda$_1574412210_nrd903__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$63265231_i9r0xx_k$ = function () {
    return this.lambda$63265231__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$1553858767_g50l1e_k$ = function () {
    return this.lambda$1553858767__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1103431088_nmuscl_k$ = function () {
    return this.lambda$_1103431088_lgm9ch_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$387162448_a4doms_k$ = function () {
    return this.lambda$387162448__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$2024839889_myksyi_k$ = function () {
    return this.lambda$2024839889__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_779533871_cand2g_k$ = function () {
    return this.lambda$_779533871_zdhyl6__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1547501133_yk0mti_k$ = function () {
    return this.lambda$_1547501133_5ajeky_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1253383182_qf8wlc_k$ = function () {
    return this.lambda$_1253383182_6ruut0__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1068102756_b5sd7a_k$ = function () {
    return this.lambda$_1068102756_c38uuu_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1888593381_wgydk8_k$ = function () {
    return this.lambda$_1888593381_pb12do_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$13705531_eexzjs_k$ = function () {
    return this.lambda$13705531__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_806785094_byr093_k$ = function () {
    return this.lambda$_806785094_pwulq3__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$167972387_u2uu6x_k$ = function () {
    return this.lambda$167972387__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$858143570_2z7g1c_k$ = function () {
    return this.lambda$858143570__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1528044013_9eptow_k$ = function () {
    return this.lambda$_1528044013_v1tr8c_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$690882826_osmtgu_k$ = function () {
    return this.lambda$690882826__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_132798645_mepn8d_k$ = function () {
    return this.lambda$_132798645_1zihy7__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1946230190_folgcn_k$ = function () {
    return this.lambda$_1946230190_bqf0wj_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_308552749_qe94d3_k$ = function () {
    return this.lambda$_308552749_9uhk9h_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_542586390_y1dn6k_k$ = function () {
    return this.lambda$_542586390_mnwfja_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1363077015_xlsj89_k$ = function () {
    return this.lambda$_1363077015_99yj9p_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$597753235_pqz0y1_k$ = function () {
    return this.lambda$597753235__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1914722222_96egru_k$ = function () {
    return this.lambda$_1914722222_upfatm_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1239975334_k2ebvs_k$ = function () {
    return this.lambda$_1239975334_qh15is_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$271963534_9o8n2b_k$ = function () {
    return this.lambda$271963534__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$1182040787_65skgt_k$ = function () {
    return this.lambda$1182040787__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1475249068_oup5uo_k$ = function () {
    return this.lambda$_1475249068_jwtmjw_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$433530645_66w2wg_k$ = function () {
    return this.lambda$433530645__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$15344468_rouzga_k$ = function () {
    return this.lambda$15344468__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$1653021909_fik9e3_k$ = function () {
    return this.lambda$1653021909__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_733165674_ih4yxg_k$ = function () {
    return this.lambda$_733165674_rhj9jq_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1151351851_5fju91_k$ = function () {
    return this.lambda$_1151351851_6a7x3j_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$486325590_94jvc1_k$ = function () {
    return this.lambda$486325590__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1070171756_k0p40n_k$ = function () {
    return this.lambda$_1070171756_5dcyq3__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1002916483_xr5ugm_k$ = function () {
    return this.lambda$_1002916483_w0k9dq_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_767238308_we5ifm_k$ = function () {
    return this.lambda$_767238308_nxuq8k_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1149041355_cvqmi7_k$ = function () {
    return this.lambda$_1149041355_9uj263__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$480661837_h5egcu_k$ = function () {
    return this.lambda$480661837__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1098683078_5azvb6_k$ = function () {
    return this.lambda$_1098683078_u0n6mm_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$1979229622_nctyue_k$ = function () {
    return this.lambda$1979229622__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$812533303_9nwvpr_k$ = function () {
    return this.lambda$812533303__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$1311557770_ds9hgm_k$ = function () {
    return this.lambda$1311557770__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$893371593_m5zkcr_k$ = function () {
    return this.lambda$893371593__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_354163016_4tiv11_k$ = function () {
    return this.lambda$_354163016_mcajft_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_686034482_s7nx5v_k$ = function () {
    return this.lambda$_686034482_n25vbz_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1520859335_pujxr3_k$ = function () {
    return this.lambda$_1520859335_bj8fmd_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1470501058_e65kpp_k$ = function () {
    return this.lambda$_1470501058_iwquax_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$332658151_1u1c1v_k$ = function () {
    return this.lambda$332658151__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_569598676_ulls4r_k$ = function () {
    return this.lambda$_569598676_4bih1z_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$1607411642_m4zlcb_k$ = function () {
    return this.lambda$1607411642__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$440715323_ft9b0g_k$ = function () {
    return this.lambda$440715323__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1766050047_ljpf9q_k$ = function () {
    return this.lambda$_1766050047_dtbrsy_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$83959680_4s7v9_k$ = function () {
    return this.lambda$83959680__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_647111397_dq23pn_k$ = function () {
    return this.lambda$_647111397_ituq4p_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_725980996_l1urin_k$ = function () {
    return this.lambda$_725980996_n4zqhd_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1892677315_uzvqf9_k$ = function () {
    return this.lambda$_1892677315_d2nnov_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$1362220930_dmopmr_k$ = function () {
    return this.lambda$1362220930__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_1082736639_vs025b_k$ = function () {
    return this.lambda$_1082736639_ffw91x_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$1235593662_yt8u7v_k$ = function () {
    return this.lambda$1235593662__1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$_838931898_lcd0nl_k$ = function () {
    return this.lambda$_838931898_jqz7ql_1;
  };
  protoOf(ComposableSingletons$AboutKt).get_lambda$1338078420_31uc5j_k$ = function () {
    return this.lambda$1338078420__1;
  };
  var ComposableSingletons$AboutKt_instance;
  function ComposableSingletons$AboutKt_getInstance() {
    if (ComposableSingletons$AboutKt_instance == null)
      new ComposableSingletons$AboutKt();
    return ComposableSingletons$AboutKt_instance;
  }
  function initAboutPage$lambda($this$Builder) {
    $this$Builder.addScalar_2iedwt_k$('title', 'About');
    return Unit_getInstance();
  }
  function AboutPage$lambda($this$H1) {
    $this$H1.id_e4l56n_k$('about-this-template');
    return Unit_getInstance();
  }
  function AboutPage$lambda_0($this$H2) {
    $this$H2.id_e4l56n_k$('learn');
    return Unit_getInstance();
  }
  function AboutPage$lambda_1($this$H3) {
    $this$H3.id_e4l56n_k$('files');
    return Unit_getInstance();
  }
  function AboutPage$lambda_2($this$H4) {
    $this$H4.id_e4l56n_k$('appentry-kt');
    return Unit_getInstance();
  }
  function AboutPage$lambda_3($this$H4) {
    $this$H4.id_e4l56n_k$('appstyles-kt');
    return Unit_getInstance();
  }
  function AboutPage$lambda_4($this$H4) {
    $this$H4.id_e4l56n_k$('sitetheme-kt');
    return Unit_getInstance();
  }
  function AboutPage$lambda_5($this$H4) {
    $this$H4.id_e4l56n_k$('components');
    return Unit_getInstance();
  }
  function AboutPage$lambda_6($this$H4) {
    $this$H4.id_e4l56n_k$('pages');
    return Unit_getInstance();
  }
  function AboutPage$lambda_7($this$H4) {
    $this$H4.id_e4l56n_k$('resources');
    return Unit_getInstance();
  }
  function AboutPage$lambda_8($this$H3) {
    $this$H3.id_e4l56n_k$('classes');
    return Unit_getInstance();
  }
  function AboutPage$lambda_9($this$H4) {
    $this$H4.id_e4l56n_k$('modifier');
    return Unit_getInstance();
  }
  function AboutPage$lambda_10($this$H4) {
    $this$H4.id_e4l56n_k$('cssstyle');
    return Unit_getInstance();
  }
  function AboutPage$lambda_11($this$H4) {
    $this$H4.id_e4l56n_k$('keyframes');
    return Unit_getInstance();
  }
  function AboutPage$lambda_12($this$H2) {
    $this$H2.id_e4l56n_k$('starting-point');
    return Unit_getInstance();
  }
  function AboutPage$lambda_13($this$H2) {
    $this$H2.id_e4l56n_k$('export-and-deploy');
    return Unit_getInstance();
  }
  function AboutPage$lambda_14($$changed) {
    return function ($composer, $force) {
      AboutPage($composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function get_COLOR_MODE_KEY() {
    return COLOR_MODE_KEY;
  }
  var COLOR_MODE_KEY;
  function initColorMode(ctx) {
    var tmp = ctx.get_config_c0698r_k$();
    var tmp0_elvis_lhs = loadFromLocalStorage(Companion_getInstance_2(), 'app:colorMode');
    tmp.set_initialColorMode_lmyh2d_k$(tmp0_elvis_lhs == null ? get_systemPreference(Companion_getInstance_2()) : tmp0_elvis_lhs);
  }
  function initStyles(ctx) {
    // Inline function 'kotlin.apply' call
    var this_0 = ctx.get_stylesheet_hk204p_k$();
    registerStyleBase(this_0, 'html, body', initStyles$lambda);
    registerStyleBase(this_0, 'body', initStyles$lambda_0);
  }
  function AppEntry(content, $composer, $changed) {
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-215587818);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(content) ? 4 : 2);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 3) === 2), $dirty & 1)) {
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(1397338389, true, AppEntry$lambda(content), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it = $composer_1.rememberedValue_4dg93v_k$();
      var tmp;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ComposableLambda$invoke$ref_80(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp0 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      SilkApp(tmp0, $composer_0, 6);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(AppEntry$lambda_0(content, $changed));
    }
  }
  function initKoin() {
    var tmp = GlobalContext_getInstance();
    tmp.startKoin_5fxk64_k$(initKoin$lambda);
  }
  function initStyles$lambda() {
    return fillMaxHeight(Companion_getInstance_3());
  }
  function initStyles$lambda_0() {
    return scrollBehavior(Companion_getInstance_3(), Companion_getInstance_4().get_Smooth_4edjo7_k$());
  }
  function AppEntry$lambda$slambda($colorMode, resultContinuation) {
    this.$colorMode_1 = $colorMode;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(AppEntry$lambda$slambda).invoke_d9fzmj_k$ = function ($this$LaunchedEffect, $completion) {
    var tmp = this.create_rcuf4x_k$($this$LaunchedEffect, $completion);
    tmp.set_result_xj64lm_k$(Unit_getInstance());
    tmp.set_exception_px07aa_k$(null);
    return tmp.doResume_5yljmg_k$();
  };
  protoOf(AppEntry$lambda$slambda).invoke_qns8j1_k$ = function (p1, $completion) {
    return this.invoke_d9fzmj_k$((!(p1 == null) ? isInterface(p1, CoroutineScope) : false) ? p1 : THROW_CCE(), $completion);
  };
  protoOf(AppEntry$lambda$slambda).doResume_5yljmg_k$ = function () {
    var suspendResult = this.get_result_iyg5d2_k$();
    $sm: do
      try {
        var tmp = this.get_state_iypx7s_k$();
        if (tmp === 0) {
          this.set_exceptionState_fex74n_k$(1);
          saveToLocalStorage(this.$colorMode_1, 'app:colorMode');
          return Unit_getInstance();
        } else if (tmp === 1) {
          throw this.get_exception_x0n6w6_k$();
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(AppEntry$lambda$slambda).create_rcuf4x_k$ = function ($this$LaunchedEffect, completion) {
    var i = new AppEntry$lambda$slambda(this.$colorMode_1, completion);
    i.$this$LaunchedEffect_1 = $this$LaunchedEffect;
    return i;
  };
  protoOf(AppEntry$lambda$slambda).create_wyq9v6_k$ = function (value, completion) {
    return this.create_rcuf4x_k$((!(value == null) ? isInterface(value, CoroutineScope) : false) ? value : THROW_CCE(), completion);
  };
  function AppEntry$lambda$slambda_0($colorMode, resultContinuation) {
    var i = new AppEntry$lambda$slambda($colorMode, resultContinuation);
    var l = function ($this$LaunchedEffect, $completion) {
      return i.invoke_d9fzmj_k$($this$LaunchedEffect, $completion);
    };
    l.$arity = 1;
    return l;
  }
  function AppEntry$lambda$lambda($content) {
    return function ($composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
        tmp = $content($composer_0, 0);
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_79(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function AppEntry$lambda($content) {
    return function ($composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
        initKoin();
        var colorMode = Companion_getInstance_2().get_current_2iudd5_k$($composer_0, 6);
        // Inline function 'androidx.compose.runtime.cache' call
        var invalid = $composer_0.changed_kpusro_k$(colorMode.get_ordinal_ip24qg_k$());
        // Inline function 'kotlin.let' call
        var it = $composer_0.rememberedValue_4dg93v_k$();
        var tmp_0;
        if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value = AppEntry$lambda$slambda_0(colorMode, null);
          $composer_0.updateRememberedValue_l1wh71_k$(value);
          tmp_0 = value;
        } else {
          tmp_0 = it;
        }
        var tmp_1 = tmp_0;
        var tmp$ret$3 = (tmp_1 == null ? true : !(tmp_1 == null)) ? tmp_1 : THROW_CCE();
        LaunchedEffect(colorMode, tmp$ret$3, $composer_0, 0);
        var tmp_2 = fillMaxHeight(toModifier(get_SmoothColorStyle(), $composer_0, com_varabyte_kobweb_silk_style_CssStyle$stableprop_getter()));
        // Inline function 'kotlin.run' call
        var dispatchReceiver = rememberComposableLambda(-990392813, true, AppEntry$lambda$lambda($content), $composer_0, 54);
        // Inline function 'androidx.compose.runtime.remember' call
        var $composer_1 = $composer_0;
        sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
        // Inline function 'androidx.compose.runtime.cache' call
        var invalid_0 = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
        // Inline function 'kotlin.let' call
        var it_0 = $composer_1.rememberedValue_4dg93v_k$();
        var tmp_3;
        if (invalid_0 || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value_0 = ComposableLambda$invoke$ref_79(dispatchReceiver);
          $composer_1.updateRememberedValue_l1wh71_k$(value_0);
          tmp_3 = value_0;
        } else {
          tmp_3 = it_0;
        }
        var tmp_4 = tmp_3;
        var tmp0 = (tmp_4 == null ? true : !(tmp_4 == null)) ? tmp_4 : THROW_CCE();
        sourceInformationMarkerEnd($composer_1);
        Surface(tmp_2, null, null, null, tmp0, $composer_0, 24576, 14);
        tmp = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_80(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function AppEntry$lambda_0($content, $$changed) {
    return function ($composer, $force) {
      AppEntry($content, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function initKoin$lambda($this$startKoin) {
    $this$startKoin.modules_5mo3b5_k$(get_moviesModule());
    return Unit_getInstance();
  }
  var org_example_app_AppServices$stable;
  function AppServices$myService$delegate$lambda($this, $qualifier, $parameters) {
    return function () {
      var tmp0 = $this;
      var tmp2 = $qualifier;
      // Inline function 'org.koin.core.component.get' call
      var parameters = $parameters;
      var tmp;
      if (isInterface(tmp0, KoinScopeComponent)) {
        // Inline function 'org.koin.core.scope.Scope.get' call
        tmp = tmp0.get_scope_iyfcq3_k$().get_80ko8d_k$(getKClass(MovieRepository), tmp2, parameters);
      } else {
        // Inline function 'org.koin.core.Koin.get' call
        // Inline function 'org.koin.core.scope.Scope.get' call
        tmp = tmp0.getKoin_18vqwx_k$().get_scopeRegistry_7zu3y0_k$().get_rootScope_60k1zr_k$().get_80ko8d_k$(getKClass(MovieRepository), tmp2, parameters);
      }
      return tmp;
    };
  }
  function AppServices$_get_myService_$ref_qsq20e() {
    return function (p0) {
      return p0.get_myService_e2u4sg_k$();
    };
  }
  function AppServices() {
    AppServices_instance = this;
    var tmp = this;
    // Inline function 'org.koin.core.component.inject' call
    var mode = KoinPlatformTools_getInstance().defaultLazyMode_cannh4_k$();
    tmp.myService$delegate_1 = lazy(mode, AppServices$myService$delegate$lambda(this, null, null));
  }
  protoOf(AppServices).get_myService_e2u4sg_k$ = function () {
    var tmp0 = this.myService$delegate_1;
    var tmp = KProperty1;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('myService', 1, tmp, AppServices$_get_myService_$ref_qsq20e(), null);
    return tmp0.get_value_j01efc_k$();
  };
  var AppServices_instance;
  function AppServices_getInstance() {
    if (AppServices_instance == null)
      new AppServices();
    return AppServices_instance;
  }
  function org_example_app_AppServices$stableprop_getter() {
    return org_example_app_AppServices$stable;
  }
  function get_HeadlineTextStyle() {
    _init_properties_AppStyles_kt__9fg0zz();
    return HeadlineTextStyle;
  }
  var HeadlineTextStyle;
  function get_SubheadlineTextStyle() {
    _init_properties_AppStyles_kt__9fg0zz();
    return SubheadlineTextStyle;
  }
  var SubheadlineTextStyle;
  function get_CircleButtonVariant() {
    _init_properties_AppStyles_kt__9fg0zz();
    return CircleButtonVariant;
  }
  var CircleButtonVariant;
  function get_UncoloredButtonVariant() {
    _init_properties_AppStyles_kt__9fg0zz();
    return UncoloredButtonVariant;
  }
  var UncoloredButtonVariant;
  function initSiteStyles(ctx) {
    _init_properties_AppStyles_kt__9fg0zz();
    var tmp = ctx.get_stylesheet_hk204p_k$();
    tmp.registerStyle_79mtge_k$('html', initSiteStyles$lambda);
    var tmp_0 = ctx.get_stylesheet_hk204p_k$();
    registerStyleBase(tmp_0, 'body', initSiteStyles$lambda_0);
    var tmp_1 = ctx.get_theme_iz24rk_k$();
    var tmp_2 = get_HorizontalDividerStyle();
    modifyStyleBase(tmp_1, tmp_2, VOID, initSiteStyles$lambda_1);
  }
  function HeadlineTextStyle$lambda($this$base) {
    _init_properties_AppStyles_kt__9fg0zz();
    return lineHeight(textAlign(fontSize(Companion_getInstance_3(), get_cssRem(3)), Companion_getInstance_5().get_Start_ih4i6x_k$()), 1.2);
  }
  function SubheadlineTextStyle$lambda($this$base) {
    _init_properties_AppStyles_kt__9fg0zz();
    return color(textAlign(fontSize(Companion_getInstance_3(), get_cssRem(1)), Companion_getInstance_5().get_Start_ih4i6x_k$()), get_color(toPalette($this$base.get_colorMode_trbg8z_k$())).toRgb_1tsrpu_k$().copyf$default_6pu18v_k$(VOID, VOID, VOID, 0.8));
  }
  function CircleButtonVariant$lambda($this$addVariantBase) {
    _init_properties_AppStyles_kt__9fg0zz();
    return borderRadius(padding(Companion_getInstance_3(), get_px(0)), get_percent(50));
  }
  function UncoloredButtonVariant$lambda($this$addVariantBase) {
    _init_properties_AppStyles_kt__9fg0zz();
    return setVariable(Companion_getInstance_3(), ButtonVars_getInstance().get_BackgroundDefaultColor_so3bvr_k$(), Colors_getInstance().get_Transparent_cxh4g9_k$());
  }
  function initSiteStyles$lambda($this$registerStyle) {
    _init_properties_AppStyles_kt__9fg0zz();
    // Inline function 'org.jetbrains.compose.web.css.StylePropertyValue' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$2 = 'no-preference';
    var tmp = new MediaFeature('prefers-reduced-motion', tmp$ret$2);
    $this$registerStyle.cssRule_7fzdgd_k$(tmp, initSiteStyles$lambda$lambda);
    return Unit_getInstance();
  }
  function initSiteStyles$lambda$lambda() {
    _init_properties_AppStyles_kt__9fg0zz();
    return scrollBehavior(Companion_getInstance_3(), Companion_getInstance_4().get_Smooth_4edjo7_k$());
  }
  function initSiteStyles$lambda_0() {
    _init_properties_AppStyles_kt__9fg0zz();
    return lineHeight(fontSize(fontFamily(Companion_getInstance_3(), ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', 'sans-serif']), get_px(18)), 1.5);
  }
  function initSiteStyles$lambda_1($this$modifyStyleBase) {
    _init_properties_AppStyles_kt__9fg0zz();
    return fillMaxWidth(Companion_getInstance_3());
  }
  var properties_initialized_AppStyles_kt_kq2bkd;
  function _init_properties_AppStyles_kt__9fg0zz() {
    if (!properties_initialized_AppStyles_kt_kq2bkd) {
      properties_initialized_AppStyles_kt_kq2bkd = true;
      var tmp = Companion_getInstance_6();
      HeadlineTextStyle = base(tmp, VOID, HeadlineTextStyle$lambda);
      var tmp_0 = Companion_getInstance_6();
      SubheadlineTextStyle = base(tmp_0, VOID, SubheadlineTextStyle$lambda);
      var tmp_1 = get_ButtonStyle();
      CircleButtonVariant = addVariantBase(tmp_1, VOID, CircleButtonVariant$lambda);
      var tmp_2 = get_ButtonStyle();
      UncoloredButtonVariant = addVariantBase(tmp_2, VOID, UncoloredButtonVariant$lambda);
    }
  }
  var org_example_app_SitePalette_Brand$stable;
  var org_example_app_SitePalette$stable;
  var org_example_app_SitePalettes$stable;
  function Brand(primary, accent) {
    primary = primary === VOID ? Companion_getInstance_7().rgb_6orfmz_k$(3965935) : primary;
    accent = accent === VOID ? Companion_getInstance_7().rgb_6orfmz_k$(15981403) : accent;
    this.primary_1 = primary;
    this.accent_1 = accent;
  }
  protoOf(Brand).get_primary_3xuktj_k$ = function () {
    return this.primary_1;
  };
  protoOf(Brand).get_accent_avafv7_k$ = function () {
    return this.accent_1;
  };
  function SitePalette(nearBackground, cobweb, brand) {
    this.nearBackground_1 = nearBackground;
    this.cobweb_1 = cobweb;
    this.brand_1 = brand;
  }
  protoOf(SitePalette).get_nearBackground_c1s3l_k$ = function () {
    return this.nearBackground_1;
  };
  protoOf(SitePalette).get_cobweb_bzyxwn_k$ = function () {
    return this.cobweb_1;
  };
  protoOf(SitePalette).get_brand_ipc50e_k$ = function () {
    return this.brand_1;
  };
  function SitePalettes() {
    SitePalettes_instance = this;
    this.light_1 = new SitePalette(Companion_getInstance_7().rgb_6orfmz_k$(16054010), Colors_getInstance().get_LightGray_i1h2r4_k$(), new Brand(Companion_getInstance_7().rgb_6orfmz_k$(3965935), Companion_getInstance_7().rgb_6orfmz_k$(16562691)));
    this.dark_1 = new SitePalette(Companion_getInstance_7().rgb_6orfmz_k$(1251103), Colors_getInstance().get_LightGray_i1h2r4_k$().inverted_adp911_k$(), new Brand(Companion_getInstance_7().rgb_6orfmz_k$(3965935), Companion_getInstance_7().rgb_6orfmz_k$(15981403)));
  }
  protoOf(SitePalettes).get_light_iuogdp_k$ = function () {
    return this.light_1;
  };
  protoOf(SitePalettes).get_dark_wokkvz_k$ = function () {
    return this.dark_1;
  };
  var SitePalettes_instance;
  function SitePalettes_getInstance() {
    if (SitePalettes_instance == null)
      new SitePalettes();
    return SitePalettes_instance;
  }
  function toSitePalette(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.get_ordinal_ip24qg_k$()) {
      case 0:
        tmp = SitePalettes_getInstance().light_1;
        break;
      case 1:
        tmp = SitePalettes_getInstance().dark_1;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function initTheme(ctx) {
    set_background(ctx.get_theme_iz24rk_k$().get_palettes_f7ft27_k$().get_light_iuogdp_k$(), Companion_getInstance_7().rgb_6orfmz_k$(16448250));
    set_color(ctx.get_theme_iz24rk_k$().get_palettes_f7ft27_k$().get_light_iuogdp_k$(), Colors_getInstance().get_Black_i7mvue_k$());
    set_background(ctx.get_theme_iz24rk_k$().get_palettes_f7ft27_k$().get_dark_wokkvz_k$(), Companion_getInstance_7().rgb_6orfmz_k$(395275));
    set_color(ctx.get_theme_iz24rk_k$().get_palettes_f7ft27_k$().get_dark_wokkvz_k$(), Colors_getInstance().get_White_ij46ow_k$());
  }
  function org_example_app_SitePalette_Brand$stableprop_getter() {
    return org_example_app_SitePalette_Brand$stable;
  }
  function org_example_app_SitePalette$stableprop_getter() {
    return org_example_app_SitePalette$stable;
  }
  function org_example_app_SitePalettes$stableprop_getter() {
    return org_example_app_SitePalettes$stable;
  }
  function get_MarkdownStyle() {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    return MarkdownStyle;
  }
  var MarkdownStyle;
  function initMarkdownLayout(ctx) {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    var tmp0_safe_receiver = ensureNotNull(get_markdown(ctx)).get_frontMatter_iz7ndr_k$().get_6bo4tg_k$('title');
    var title = tmp0_safe_receiver == null ? null : singleOrNull(tmp0_safe_receiver);
    // Inline function 'kotlin.require' call
    if (!!(title == null)) {
      var message = 'Markdown file must set "title" in frontmatter';
      throw IllegalArgumentException_init_$Create$(toString(message));
    }
    var tmp0 = ctx.get_data_wokkxf_k$();
    // Inline function 'com.varabyte.kobweb.core.data.add' call
    var value = new PageLayoutData(title);
    tmp0.set_wb2scb_k$(getKClass(PageLayoutData), value);
  }
  function MarkdownLayout(content, $composer, $changed) {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-584464285);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(content) ? 4 : 2);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 3) === 2), $dirty & 1)) {
      var tmp = get_MarkdownStyle();
      var tmp_0 = toAttrs(tmp, null, $composer_0, com_varabyte_kobweb_silk_style_CssStyle$stableprop_getter(), 1);
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(53848610, true, MarkdownLayout$lambda(content), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it = $composer_1.rememberedValue_4dg93v_k$();
      var tmp_1;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ComposableLambda$invoke$ref_81(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value);
        tmp_1 = value;
      } else {
        tmp_1 = it;
      }
      var tmp_2 = tmp_1;
      var tmp0 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      Div(tmp_0, tmp0, $composer_0, 48, 0);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(MarkdownLayout$lambda_0(content, $changed));
    }
  }
  function MarkdownStyle$lambda($this$CssStyle) {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    $this$CssStyle.base_y8uu8g_k$(MarkdownStyle$lambda$lambda);
    $this$CssStyle.cssRule_fe6cwq_k$('h1', MarkdownStyle$lambda$lambda_0);
    $this$CssStyle.cssRule_fe6cwq_k$('h2', MarkdownStyle$lambda$lambda_1);
    $this$CssStyle.cssRule_fe6cwq_k$('h3', MarkdownStyle$lambda$lambda_2);
    $this$CssStyle.cssRule_fe6cwq_k$('h4', MarkdownStyle$lambda$lambda_3);
    $this$CssStyle.cssRule_fe6cwq_k$('ul', MarkdownStyle$lambda$lambda_4);
    $this$CssStyle.cssRule_fe6cwq_k$(' :is(li,ol,ul)', MarkdownStyle$lambda$lambda_5);
    $this$CssStyle.cssRule_fe6cwq_k$('code', MarkdownStyle$lambda$lambda_6($this$CssStyle));
    $this$CssStyle.cssRule_fe6cwq_k$('pre', MarkdownStyle$lambda$lambda_7);
    $this$CssStyle.cssRule_fe6cwq_k$('pre > code', MarkdownStyle$lambda$lambda_8($this$CssStyle));
    return Unit_getInstance();
  }
  function MarkdownStyle$lambda$lambda() {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    return fillMaxSize(Companion_getInstance_3());
  }
  function MarkdownStyle$lambda$lambda_0() {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    return lineHeight(margin(fontWeight(fontSize(Companion_getInstance_3(), get_cssRem(3)), 400), VOID, VOID, get_cssRem(2.5)), 1.2);
  }
  function MarkdownStyle$lambda$lambda_1() {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    return margin_0(fontWeight(fontSize(Companion_getInstance_3(), get_cssRem(3)), 300), get_cssRem(2));
  }
  function MarkdownStyle$lambda$lambda_2() {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    return margin_0(fontWeight(fontSize(Companion_getInstance_3(), get_cssRem(2.4)), 300), get_cssRem(1.5));
  }
  function MarkdownStyle$lambda$lambda_3() {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    return margin(fontWeight_0(fontSize(Companion_getInstance_3(), get_cssRem(1.2)), Companion_getInstance_8().get_Bolder_3mclb9_k$()), get_cssRem(1), VOID, get_cssRem(0.5));
  }
  function MarkdownStyle$lambda$lambda_4() {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    return overflowWrap(fillMaxWidth(Companion_getInstance_3()), Companion_getInstance_9().get_BreakWord_a9p49s_k$());
  }
  function MarkdownStyle$lambda$lambda_5() {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    return margin(Companion_getInstance_3(), VOID, VOID, get_cssRem(0.25));
  }
  function MarkdownStyle$lambda$lambda_6($this_CssStyle) {
    return function () {
      return fontWeight_0(color(Companion_getInstance_3(), get_color(toPalette($this_CssStyle.get_colorMode_trbg8z_k$())).toRgb_1tsrpu_k$().copyf$default_6pu18v_k$(VOID, VOID, VOID, 0.8)), Companion_getInstance_8().get_Bolder_3mclb9_k$());
    };
  }
  function MarkdownStyle$lambda$lambda_7() {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    return fillMaxWidth(margin(Companion_getInstance_3(), get_cssRem(0.5), VOID, get_cssRem(2)));
  }
  function MarkdownStyle$lambda$lambda$lambda($this$overflow) {
    _init_properties_MarkdownLayout_kt__1k3pk7();
    $this$overflow.x_7tere2_k$(Companion_getInstance_10().get_Auto_wnyn88_k$());
    return Unit_getInstance();
  }
  function MarkdownStyle$lambda$lambda_8($this_CssStyle) {
    return function () {
      var tmp = Companion_getInstance_3();
      // Inline function 'org.jetbrains.compose.web.css.Companion.Block' call
      Companion_getInstance_11();
      // Inline function 'org.jetbrains.compose.web.css.DisplayStyle' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = backgroundColor(fillMaxWidth(display(tmp, 'block')), toSitePalette($this_CssStyle.get_colorMode_trbg8z_k$()).get_nearBackground_c1s3l_k$());
      var tmp_1 = get_px(1);
      // Inline function 'org.jetbrains.compose.web.css.Companion.Solid' call
      Companion_getInstance_12();
      // Inline function 'org.jetbrains.compose.web.css.LineStyle' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_2 = fontSize(padding(borderRadius(border(tmp_0, tmp_1, 'solid', get_color(toPalette($this_CssStyle.get_colorMode_trbg8z_k$()))), get_cssRem(0.25)), get_cssRem(0.5)), get_cssRem(1));
      return overflow(tmp_2, MarkdownStyle$lambda$lambda$lambda);
    };
  }
  function MarkdownLayout$lambda($content) {
    return function ($this$Div, $composer, $changed) {
      var $composer_0 = $composer;
      $content($composer_0, 0);
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_81(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function MarkdownLayout$lambda_0($content, $$changed) {
    return function ($composer, $force) {
      MarkdownLayout($content, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  var properties_initialized_MarkdownLayout_kt_c0ljiz;
  function _init_properties_MarkdownLayout_kt__1k3pk7() {
    if (!properties_initialized_MarkdownLayout_kt_c0ljiz) {
      properties_initialized_MarkdownLayout_kt_c0ljiz = true;
      MarkdownStyle = CssStyle(VOID, MarkdownStyle$lambda);
    }
  }
  function get_PageContentStyle() {
    _init_properties_PageLayout_kt__pf69s7();
    return PageContentStyle;
  }
  var PageContentStyle;
  var org_example_app_components_layouts_PageLayoutData$stable;
  function SvgCobweb(modifier, $composer, $changed) {
    _init_properties_PageLayout_kt__pf69s7();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-1405805726);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changed_ga7h3f_k$(modifier) ? 4 : 2);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 3) === 2), $dirty & 1)) {
      var color = toSitePalette(Companion_getInstance_2().get_current_2iudd5_k$($composer_0, 6)).get_cobweb_bzyxwn_k$();
      var tmp = maxWidth(modifier, get_percent(100));
      // Inline function 'androidx.compose.runtime.cache' call
      var this_0 = $composer_0;
      // Inline function 'kotlin.let' call
      var it = this_0.rememberedValue_4dg93v_k$();
      var tmp_0;
      if (false || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = SvgCobweb$lambda;
        this_0.updateRememberedValue_l1wh71_k$(value);
        tmp_0 = value;
      } else {
        tmp_0 = it;
      }
      var tmp_1 = tmp_0;
      var tmp$ret$3 = (tmp_1 == null ? true : !(tmp_1 == null)) ? tmp_1 : THROW_CCE();
      var tmp_2 = toAttrs_0(tmp, tmp$ret$3);
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(1676198964, true, SvgCobweb$lambda_0(color), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it_0 = $composer_1.rememberedValue_4dg93v_k$();
      var tmp_3;
      if (invalid || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_0 = ComposableLambda$invoke$ref_84(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value_0);
        tmp_3 = value_0;
      } else {
        tmp_3 = it_0;
      }
      var tmp_4 = tmp_3;
      var tmp0 = (tmp_4 == null ? true : !(tmp_4 == null)) ? tmp_4 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      Svg(tmp_2, tmp0, $composer_0, 48, 0);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(SvgCobweb$lambda_1(modifier, $changed));
    }
  }
  function PageLayoutData(title) {
    this.title_1 = title;
  }
  protoOf(PageLayoutData).get_title_iz32un_k$ = function () {
    return this.title_1;
  };
  function PageLayout(ctx, content, $composer, $changed) {
    _init_properties_PageLayout_kt__pf69s7();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-87651282);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ((($changed & 8) === 0 ? $composer_0.changed_ga7h3f_k$(ctx) : $composer_0.changedInstance_s1wkiy_k$(ctx)) ? 4 : 2);
    if (($changed & 48) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(content) ? 32 : 16);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 19) === 18), $dirty & 1)) {
      // Inline function 'com.varabyte.kobweb.core.data.getValue' call
      var this_0 = ctx.get_data_wokkxf_k$();
      var data = getValue(this_0, getKClass(PageLayoutData));
      var tmp0 = $composer_0;
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_0.changed_ga7h3f_k$(data);
      // Inline function 'kotlin.let' call
      var it = tmp0.rememberedValue_4dg93v_k$();
      var tmp;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = PageLayout$slambda_0(data, null);
        tmp0.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp$ret$4 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      LaunchedEffect(data.title_1, tmp$ret$4, $composer_0, 0);
      var tmp_1 = minHeight(fillMaxWidth(Companion_getInstance_3()), get_vh(100));
      // Inline function 'androidx.compose.runtime.cache' call
      var this_1 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_0 = this_1.rememberedValue_4dg93v_k$();
      var tmp_2;
      if (false || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_0 = PageLayout$lambda;
        this_1.updateRememberedValue_l1wh71_k$(value_0);
        tmp_2 = value_0;
      } else {
        tmp_2 = it_0;
      }
      var tmp_3 = tmp_2;
      var tmp$ret$8 = (tmp_3 == null ? true : !(tmp_3 == null)) ? tmp_3 : THROW_CCE();
      var tmp_4 = gridTemplateRows(tmp_1, tmp$ret$8);
      var tmp_5 = Center_getInstance();
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(-308655564, true, PageLayout$lambda_0(content), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid_0 = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it_1 = $composer_1.rememberedValue_4dg93v_k$();
      var tmp_6;
      if (invalid_0 || it_1 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_1 = ComposableLambda$invoke$ref_87(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value_1);
        tmp_6 = value_1;
      } else {
        tmp_6 = it_1;
      }
      var tmp_7 = tmp_6;
      var tmp0_0 = (tmp_7 == null ? true : !(tmp_7 == null)) ? tmp_7 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      Box(tmp_4, tmp_5, null, tmp0_0, $composer_0, 3072 | com_varabyte_kobweb_compose_ui_Alignment_Center$stableprop_getter() << 3, 4);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(PageLayout$lambda_1(ctx, content, $changed));
    }
  }
  function org_example_app_components_layouts_PageLayoutData$stableprop_getter() {
    return org_example_app_components_layouts_PageLayoutData$stable;
  }
  function PageContentStyle$lambda($this$CssStyle) {
    _init_properties_PageLayout_kt__pf69s7();
    $this$CssStyle.base_y8uu8g_k$(PageContentStyle$lambda$lambda);
    return Unit_getInstance();
  }
  function PageContentStyle$lambda$lambda() {
    _init_properties_PageLayout_kt__pf69s7();
    var tmp0_$receiver = fillMaxSize(Companion_getInstance_3());
    var tmp1_leftRight = get_cssRem(2);
    var tmp2_top = get_cssRem(4);
    return padding_0(tmp0_$receiver, tmp2_top, tmp1_leftRight);
  }
  function SvgCobweb$lambda($this$toAttrs) {
    _init_properties_PageLayout_kt__pf69s7();
    $this$toAttrs.width_3dri8b_k$(get_cssRem(25));
    $this$toAttrs.height_vnwjw4_k$(get_cssRem(20));
    return Unit_getInstance();
  }
  function SvgCobweb$lambda$lambda$lambda($this$RadialGradient) {
    _init_properties_PageLayout_kt__pf69s7();
    $this$RadialGradient.cx_7c4b4q_k$(0);
    $this$RadialGradient.cy_5a8zln_k$(0);
    $this$RadialGradient.r_uxqzt5_k$(get_percent(120));
    return Unit_getInstance();
  }
  function SvgCobweb$lambda$lambda$lambda_0($color) {
    return function ($this$RadialGradient, $composer, $changed) {
      var $composer_0 = $composer;
      var tmp = get_percent(50);
      Stop($this$RadialGradient, tmp, $color, null, $composer_0, 14 & $changed, 4);
      Stop($this$RadialGradient, get_percent(100), $color, 0.0, $composer_0, 3072 | 14 & $changed, 0);
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_82(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function SvgCobweb$lambda$lambda($cobwebFadeOutId, $color) {
    return function ($this$Defs, $composer, $changed) {
      var $composer_0 = $composer;
      // Inline function 'androidx.compose.runtime.cache' call
      // Inline function 'kotlin.let' call
      var it = $composer_0.rememberedValue_4dg93v_k$();
      var tmp;
      if (false || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = SvgCobweb$lambda$lambda$lambda;
        $composer_0.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp_1 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(-1063110510, true, SvgCobweb$lambda$lambda$lambda_0($color), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it_0 = $composer_1.rememberedValue_4dg93v_k$();
      var tmp_2;
      if (invalid || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_0 = ComposableLambda$invoke$ref_82(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value_0);
        tmp_2 = value_0;
      } else {
        tmp_2 = it_0;
      }
      var tmp_3 = tmp_2;
      var tmp0 = (tmp_3 == null ? true : !(tmp_3 == null)) ? tmp_3 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      RadialGradient($this$Defs, $cobwebFadeOutId, tmp_1, tmp0, $composer_0, 3504 | 14 & $changed, 0);
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_83(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function SvgCobweb$lambda$lambda$lambda_1($this$transform) {
    _init_properties_PageLayout_kt__pf69s7();
    $this$transform.scale$default_les05r_k$(0.6);
    return Unit_getInstance();
  }
  function SvgCobweb$lambda$lambda_0($cobwebFadeOutId) {
    return function ($this$Path) {
      $this$Path.d_e5qqiu_k$('M-19.5501 -131.516L37.5899-59.412C34.8649 -10.82 13.8419 26.38 -14.8001 60.62L-21.5161 58.86V78.18L-18.9591 78.852C-3.60911 123.917 -9.87111 169.679 -17.1391 217.146L-21.5151 219.193V239.823L-12.3351 235.529C-5.81911 246.236 1.32289 262.576 6.72489 276.859C10.0329 285.624 13.1183 294.472 15.9779 303.394L-21.5151 341.084V343.514H2.42689L30.9769 314.814C40.2469 314.451 72.7469 313.341 113.677 314.064C160.421 314.889 216.289 318.364 252.727 327.731L257.807 343.515H277.439L270.009 320.427C305.949 278.917 341.921 239.902 401.743 218.087L453.517 238.573V218.476L410.534 201.468C404.16 162.258 423.289 124.803 441.154 84.788L453.517 82.203V63.111L447.194 64.434L441.744 61.631C385.656 32.8 365.41 -16.36 348.444 -71.07L392.628 -131.516H369.478L330.878 -78.706C272.605 -77.452 218.403 -81.169 176.432 -116.496L174.158 -131.516H155.258L158.096 -112.766C130.96 -83.776 100.532 -64.812 53.5119 -69.41L4.29189 -131.516H-19.5521H-19.5501ZM180.367 -90.512C220.975 -64.208 268.865 -59.618 317.121 -59.882L283.981 -14.542C247.393 -14.146 214.125 -17.576 188.136 -39.18L180.367 -90.512ZM161.533 -90.072L169.823 -35.297C152.008 -16.681 132.529 -5.117 101.828 -8.443L68.7519 -50.18C107.345 -50.92 137.11 -67.324 161.532 -90.072H161.533ZM334.857 -52.48C350.393 -5.51302 371.907 40.21 419.407 70.242L367.639 81.062L366.823 80.645C329.553 61.5 316.378 29.005 304.888 -8.18501L304.172 -10.5L334.855 -52.48H334.857ZM54.1169 -38.562L88.5099 4.836C85.9869 34.419 73.1059 57.496 55.3699 79.043L4.96589 65.81C28.6799 36.036 47.6059 2.41699 54.1179 -38.563L54.1169 -38.562ZM191.965 -13.872C215.901 -0.177994 243.015 3.528 270.369 4.076L237.459 49.104C222.401 42.74 211.322 31.351 198.889 18.779L196.546 16.409L191.964 -13.871L191.965 -13.872ZM173.187 -13.062L178.779 23.893C167.603 31.393 154.343 36.043 139.733 39.385L116.831 10.488C139.541 9.093 157.926 -0.192001 173.187 -13.062ZM290.567 8.11099C300.313 37.266 313.713 66.128 341.147 86.601L285.219 98.291C272.222 87.109 265.242 73.557 258.063 58.401L256.393 54.871L290.567 8.11099ZM104.135 24.554L123.277 48.708L123.199 49.418C121.269 66.783 114.322 79.048 106.549 92.481L75.0129 84.201C88.2249 66.845 98.9529 47.373 104.133 24.554H104.135ZM181.809 43.907L187.821 83.649C184.26 84.3288 180.81 85.5 177.571 87.129L152.394 55.362C162.584 52.612 172.524 49.017 181.808 43.908L181.809 43.907ZM201.169 46.95C208.524 53.528 216.689 59.672 226.321 64.34L210.487 86.002C209.307 85.5035 208.103 85.0636 206.88 84.684L201.17 46.949L201.169 46.95ZM138.419 67.814L163.329 99.244C161.729 101.454 160.361 103.823 159.249 106.314L125.335 97.412C130.29 88.655 135.165 79.159 138.419 67.814ZM243.944 71.896C249.064 82.311 255.048 92.991 263.597 102.809L232.454 109.317C230.89 104.865 228.541 100.73 225.517 97.107L243.944 71.896ZM2.17189 84.4L51.0449 97.23C60.2719 125.445 56.8399 154.31 52.2449 184.678L3.17289 207.64C9.12289 167.493 13.4619 126.226 2.17189 84.4ZM418.314 89.562C403.381 122.197 388.2 156.295 390.881 193.692L347.141 176.385C343.541 151.369 355.917 126.94 367.866 100.107L418.316 89.563L418.314 89.562ZM71.7379 102.662L99.3519 109.91L99.9139 111.31C106.014 126.443 105.297 143.082 102.814 161.018L72.4959 175.203C75.7099 151.691 77.4719 127.39 71.7379 102.662ZM345.033 104.879C335.99 124.696 327.236 145.682 327.781 168.726L291.194 154.249C291.19 141.101 292.589 131.409 300.314 120.329L305.294 113.185L345.034 104.878L345.033 104.879ZM120.673 115.507L155.91 124.759C156.126 128.317 156.825 131.829 157.988 135.199L122.718 151.702C123.768 139.802 123.644 127.654 120.673 115.507ZM279.833 118.507C275.208 127.94 273.453 137.397 272.885 147.005L233.607 131.465C233.873 130.34 234.077 129.192 234.247 128.035L279.832 118.507H279.833ZM225.037 148.169L261.541 162.612C252.631 167.192 244.225 173.148 236.864 178.772C233.505 181.339 230.209 183.988 226.978 186.714L216.876 155.317C219.916 153.317 222.662 150.909 225.038 148.169H225.037ZM166.917 151.653L129.26 189.51C126.702 183.31 123.242 178.363 119.672 174.275L119.76 173.719L166.914 151.653H166.917ZM184.647 160.325C189.395 161.652 194.351 162.077 199.256 161.58L209.729 194.12C196.415 193.96 172.116 194.196 148.036 197.13L184.646 160.326L184.647 160.325ZM288.133 173.135L313.496 183.169C284.096 198.089 263.12 219.065 244.244 240.369L233.2 206.05C236.754 202.876 241.93 198.42 248.21 193.623C259.63 184.896 274.418 175.923 283.895 173.996L288.133 173.135ZM101.635 182.2L103.152 183.725C109 189.6 113.125 194.028 114.375 204.475L83.2319 235.783C82.8819 233.513 82.4939 231.153 82.0319 228.641C80.0219 217.691 77.5839 205.699 72.7069 195.737L101.635 182.202V182.2ZM337.563 192.693L376.781 208.211C327.358 230.711 293.866 264.895 263.331 299.681L250.896 261.034C274.999 233.196 298.569 207.418 337.564 192.694L337.563 192.693ZM55.5769 203.75C58.5789 210.587 61.7989 221.92 63.6529 232.016C65.2349 240.626 66.1529 248.096 66.6329 252.466L30.7509 288.541C28.6803 282.405 26.4966 276.307 24.2009 270.251C18.8269 256.035 12.2079 240.239 4.59089 227.611L55.5769 203.751V203.75ZM206.44 212.898C210.408 212.892 213.254 212.928 215.79 212.963L226.186 245.263C199.929 241.113 167.553 241.073 139.129 242.078C123.554 242.628 111.125 243.405 101.272 244.143L125.38 219.906L126.33 219.676C150.076 213.886 186.19 212.93 206.44 212.898ZM164.248 260.288C189.172 260.235 214.614 261.554 232.664 265.391L246.092 307.118C207.384 298.888 157.108 296.141 114.006 295.38C86.7839 294.898 64.7689 295.192 50.1359 295.553L80.9359 264.59C88.7009 263.833 111.646 261.748 139.789 260.754C147.689 260.474 155.939 260.304 164.247 260.287L164.248 260.288Z');
      $this$Path.transform_smv5a6_k$(SvgCobweb$lambda$lambda$lambda_1);
      $this$Path.fill_gyvskv_k$($cobwebFadeOutId);
      return Unit_getInstance();
    };
  }
  function SvgCobweb$lambda_0($color) {
    return function ($this$Svg, $composer, $changed) {
      var $composer_0 = $composer;
      var cobwebFadeOutId = _SvgId___init__impl__pmt7ru('cobweb-fade-out');
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(1723217622, true, SvgCobweb$lambda$lambda(cobwebFadeOutId, $color), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it = $composer_1.rememberedValue_4dg93v_k$();
      var tmp;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ComposableLambda$invoke$ref_83(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp0 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      Defs($this$Svg, null, tmp0, $composer_0, 384 | 14 & $changed, 1);
      // Inline function 'androidx.compose.runtime.cache' call
      // Inline function 'kotlin.let' call
      var it_0 = $composer_0.rememberedValue_4dg93v_k$();
      var tmp_1;
      if (false || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_0 = SvgCobweb$lambda$lambda_0(cobwebFadeOutId);
        $composer_0.updateRememberedValue_l1wh71_k$(value_0);
        tmp_1 = value_0;
      } else {
        tmp_1 = it_0;
      }
      var tmp_2 = tmp_1;
      var tmp$ret$10 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
      Path($this$Svg, tmp$ret$10, $composer_0, 48 | 14 & $changed);
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_84(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function SvgCobweb$lambda_1($modifier, $$changed) {
    return function ($composer, $force) {
      SvgCobweb($modifier, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function PageLayout$slambda($data, resultContinuation) {
    this.$data_1 = $data;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(PageLayout$slambda).invoke_d9fzmj_k$ = function ($this$LaunchedEffect, $completion) {
    var tmp = this.create_rcuf4x_k$($this$LaunchedEffect, $completion);
    tmp.set_result_xj64lm_k$(Unit_getInstance());
    tmp.set_exception_px07aa_k$(null);
    return tmp.doResume_5yljmg_k$();
  };
  protoOf(PageLayout$slambda).invoke_qns8j1_k$ = function (p1, $completion) {
    return this.invoke_d9fzmj_k$((!(p1 == null) ? isInterface(p1, CoroutineScope) : false) ? p1 : THROW_CCE(), $completion);
  };
  protoOf(PageLayout$slambda).doResume_5yljmg_k$ = function () {
    var suspendResult = this.get_result_iyg5d2_k$();
    $sm: do
      try {
        var tmp = this.get_state_iypx7s_k$();
        if (tmp === 0) {
          this.set_exceptionState_fex74n_k$(1);
          document.title = 'Kobweb - ' + this.$data_1.title_1;
          return Unit_getInstance();
        } else if (tmp === 1) {
          throw this.get_exception_x0n6w6_k$();
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(PageLayout$slambda).create_rcuf4x_k$ = function ($this$LaunchedEffect, completion) {
    var i = new PageLayout$slambda(this.$data_1, completion);
    i.$this$LaunchedEffect_1 = $this$LaunchedEffect;
    return i;
  };
  protoOf(PageLayout$slambda).create_wyq9v6_k$ = function (value, completion) {
    return this.create_rcuf4x_k$((!(value == null) ? isInterface(value, CoroutineScope) : false) ? value : THROW_CCE(), completion);
  };
  function PageLayout$slambda_0($data, resultContinuation) {
    var i = new PageLayout$slambda($data, resultContinuation);
    var l = function ($this$LaunchedEffect, $completion) {
      return i.invoke_d9fzmj_k$($this$LaunchedEffect, $completion);
    };
    l.$arity = 1;
    return l;
  }
  function PageLayout$lambda($this$gridTemplateRows) {
    _init_properties_PageLayout_kt__pf69s7();
    $this$gridTemplateRows.size_q03g6h_k$(get_fr(1));
    $this$gridTemplateRows.size_azcpvi_k$($this$gridTemplateRows.get_minContent_f65gog_k$());
    return Unit_getInstance();
  }
  function PageLayout$lambda$lambda$lambda($content, $this_Column) {
    return function ($this$Div, $composer, $changed) {
      var $composer_0 = $composer;
      $content($this_Column, $composer_0, 0);
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_85(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function PageLayout$lambda$lambda($content) {
    return function ($this$Column, $composer, $changed) {
      var $composer_0 = $composer;
      var $dirty = $changed;
      var tmp;
      if (($changed & 6) === 0) {
        $dirty = $dirty | ($composer_0.changed_ga7h3f_k$($this$Column) ? 4 : 2);
        tmp = Unit_getInstance();
      }
      var tmp_0;
      if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 19) === 18), $dirty & 1)) {
        NavHeader($composer_0, 0);
        var tmp_1 = get_PageContentStyle();
        var tmp_2 = toAttrs(tmp_1, null, $composer_0, com_varabyte_kobweb_silk_style_CssStyle$stableprop_getter(), 1);
        // Inline function 'kotlin.run' call
        var dispatchReceiver = rememberComposableLambda(1566563242, true, PageLayout$lambda$lambda$lambda($content, $this$Column), $composer_0, 54);
        // Inline function 'androidx.compose.runtime.remember' call
        var $composer_1 = $composer_0;
        sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
        // Inline function 'androidx.compose.runtime.cache' call
        var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
        // Inline function 'kotlin.let' call
        var it = $composer_1.rememberedValue_4dg93v_k$();
        var tmp_3;
        if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value = ComposableLambda$invoke$ref_85(dispatchReceiver);
          $composer_1.updateRememberedValue_l1wh71_k$(value);
          tmp_3 = value;
        } else {
          tmp_3 = it;
        }
        var tmp_4 = tmp_3;
        var tmp0 = (tmp_4 == null ? true : !(tmp_4 == null)) ? tmp_4 : THROW_CCE();
        sourceInformationMarkerEnd($composer_1);
        Div(tmp_2, tmp0, $composer_0, 48, 0);
        tmp_0 = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp_0 = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_86(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function PageLayout$lambda_0($content) {
    return function ($this$Box, $composer, $changed) {
      var $composer_0 = $composer;
      var $dirty = $changed;
      var tmp;
      if (($changed & 6) === 0) {
        $dirty = $dirty | ($composer_0.changed_ga7h3f_k$($this$Box) ? 4 : 2);
        tmp = Unit_getInstance();
      }
      var tmp_0;
      if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 19) === 18), $dirty & 1)) {
        SvgCobweb($this$Box.align_s6rwef_k$(gridRow(Companion_getInstance_3(), 1), TopStart_getInstance()), $composer_0, 0);
        var tmp_1 = gridRow(fillMaxSize(Companion_getInstance_3()), 1);
        var tmp_2 = CenterHorizontally_getInstance();
        // Inline function 'kotlin.run' call
        var dispatchReceiver = rememberComposableLambda(-1637893845, true, PageLayout$lambda$lambda($content), $composer_0, 54);
        // Inline function 'androidx.compose.runtime.remember' call
        var $composer_1 = $composer_0;
        sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
        // Inline function 'androidx.compose.runtime.cache' call
        var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
        // Inline function 'kotlin.let' call
        var it = $composer_1.rememberedValue_4dg93v_k$();
        var tmp_3;
        if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value = ComposableLambda$invoke$ref_86(dispatchReceiver);
          $composer_1.updateRememberedValue_l1wh71_k$(value);
          tmp_3 = value;
        } else {
          tmp_3 = it;
        }
        var tmp_4 = tmp_3;
        var tmp0 = (tmp_4 == null ? true : !(tmp_4 == null)) ? tmp_4 : THROW_CCE();
        sourceInformationMarkerEnd($composer_1);
        Column(tmp_1, null, tmp_2, null, tmp0, $composer_0, 24576 | com_varabyte_kobweb_compose_ui_Alignment_CenterHorizontally$stableprop_getter() << 6, 10);
        Footer(gridRow(fillMaxWidth(Companion_getInstance_3()), 2), $composer_0, 0, 0);
        tmp_0 = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp_0 = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_87(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function PageLayout$lambda_1($ctx, $content, $$changed) {
    return function ($composer, $force) {
      PageLayout($ctx, $content, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  var properties_initialized_PageLayout_kt_piu0g5;
  function _init_properties_PageLayout_kt__pf69s7() {
    if (!properties_initialized_PageLayout_kt_piu0g5) {
      properties_initialized_PageLayout_kt_piu0g5 = true;
      PageContentStyle = CssStyle(VOID, PageContentStyle$lambda);
      org_example_app_components_layouts_PageLayoutData$stable = 0;
    }
  }
  function get_FooterStyle() {
    _init_properties_Footer_kt__fc6p2z();
    return FooterStyle;
  }
  var FooterStyle;
  function Footer(modifier, $composer, $changed, $default) {
    _init_properties_Footer_kt__fc6p2z();
    var modifier_0 = {_v: modifier};
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-2033539608);
    var $dirty = $changed;
    if (!(($default & 1) === 0))
      $dirty = $dirty | 6;
    else if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changed_ga7h3f_k$(modifier_0._v) ? 4 : 2);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 3) === 2), $dirty & 1)) {
      if (!(($default & 1) === 0)) {
        modifier_0._v = Companion_getInstance_3();
      }
      var tmp = toModifier(get_FooterStyle(), $composer_0, com_varabyte_kobweb_silk_style_CssStyle$stableprop_getter()).then_mmfvo6_k$(modifier_0._v);
      var tmp_0 = Center_getInstance();
      Box(tmp, tmp_0, null, ComposableSingletons$FooterKt_getInstance().lambda$_1888841106_nyoht3__1, $composer_0, 3072 | com_varabyte_kobweb_compose_ui_Alignment_Center$stableprop_getter() << 3, 4);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(Footer$lambda(modifier_0, $changed, $default));
    }
  }
  function ComposableLambda$invoke$ref_88(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$FooterKt$lambda$1634672844$lambda($this$Span, $composer, $changed) {
    var $composer_0 = $composer;
    var sitePalette = toSitePalette(Companion_getInstance_2().get_current_2iudd5_k$($composer_0, 6));
    SpanText('Built with ', null, null, null, $composer_0, 6, 14);
    var tmp = setVariable(Companion_getInstance_3(), get_ColorVar(), sitePalette.get_brand_ipc50e_k$().get_primary_3xuktj_k$());
    var tmp_0 = get_UncoloredLinkVariant();
    Link_0('https://github.com/varabyte/kobweb', 'Kobweb', tmp, tmp_0, null, null, null, null, $composer_0, 54 | com_varabyte_kobweb_silk_style_CssStyleVariant$stableprop_getter() << 9, 240);
    SpanText(', template designed by ', null, null, null, $composer_0, 6, 14);
    var tmp_1 = whiteSpace(setVariable(Companion_getInstance_3(), get_ColorVar(), sitePalette.get_brand_ipc50e_k$().get_accent_avafv7_k$()), Companion_getInstance_13().get_NoWrap_21tqz8_k$());
    var tmp_2 = get_UncoloredLinkVariant();
    Link_0('https://ui-rocket.com', 'UI Rocket', tmp_1, tmp_2, null, null, null, null, $composer_0, 54 | com_varabyte_kobweb_silk_style_CssStyleVariant$stableprop_getter() << 9, 240);
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_89(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$FooterKt$lambda$_1888841106$lambda_v169t($this$Box, $composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
      Span(toAttrs_0(textAlign(Companion_getInstance_3(), Companion_getInstance_5().get_Center_3arb0i_k$())), ComposableSingletons$FooterKt_getInstance().lambda$1634672844__1, $composer_0, 48, 0);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableSingletons$FooterKt() {
    ComposableSingletons$FooterKt_instance = this;
    var tmp = this;
    tmp.lambda$1634672844__1 = ComposableLambda$invoke$ref_88(composableLambdaInstance(1634672844, false, ComposableSingletons$FooterKt$lambda$1634672844$lambda));
    var tmp_0 = this;
    tmp_0.lambda$_1888841106_nyoht3__1 = ComposableLambda$invoke$ref_89(composableLambdaInstance(-1888841106, false, ComposableSingletons$FooterKt$lambda$_1888841106$lambda_v169t));
  }
  protoOf(ComposableSingletons$FooterKt).get_lambda$1634672844_8hodx0_k$ = function () {
    return this.lambda$1634672844__1;
  };
  protoOf(ComposableSingletons$FooterKt).get_lambda$_1888841106_6chxir_k$ = function () {
    return this.lambda$_1888841106_nyoht3__1;
  };
  var ComposableSingletons$FooterKt_instance;
  function ComposableSingletons$FooterKt_getInstance() {
    if (ComposableSingletons$FooterKt_instance == null)
      new ComposableSingletons$FooterKt();
    return ComposableSingletons$FooterKt_instance;
  }
  function FooterStyle$lambda($this$base) {
    _init_properties_Footer_kt__fc6p2z();
    return padding_1(backgroundColor(Companion_getInstance_3(), toSitePalette($this$base.get_colorMode_trbg8z_k$()).get_nearBackground_c1s3l_k$()), get_cssRem(1.5), get_percent(10));
  }
  function Footer$lambda($modifier, $$changed, $$default) {
    return function ($composer, $force) {
      Footer($modifier._v, $composer, updateChangedFlags($$changed | 1), $$default);
      return Unit_getInstance();
    };
  }
  var properties_initialized_Footer_kt_pg7k03;
  function _init_properties_Footer_kt__fc6p2z() {
    if (!properties_initialized_Footer_kt_pg7k03) {
      properties_initialized_Footer_kt_pg7k03 = true;
      var tmp = Companion_getInstance_6();
      FooterStyle = base(tmp, VOID, FooterStyle$lambda);
    }
  }
  function get_NavHeaderStyle() {
    _init_properties_NavHeader_kt__vdotjy();
    return NavHeaderStyle;
  }
  var NavHeaderStyle;
  function get_SideMenuSlideInAnim() {
    _init_properties_NavHeader_kt__vdotjy();
    return SideMenuSlideInAnim;
  }
  var SideMenuSlideInAnim;
  function NavLink(path, text, $composer, $changed) {
    _init_properties_NavHeader_kt__vdotjy();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(1742759326);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changed_ga7h3f_k$(path) ? 4 : 2);
    if (($changed & 48) === 0)
      $dirty = $dirty | ($composer_0.changed_ga7h3f_k$(text) ? 32 : 16);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 19) === 18), $dirty & 1)) {
      var tmp = get_UndecoratedLinkVariant().then_9h6e8h_k$(get_UncoloredLinkVariant());
      Link_0(path, text, null, tmp, null, null, null, null, $composer_0, 14 & $dirty | 112 & $dirty | com_varabyte_kobweb_silk_style_CssStyleVariant$stableprop_getter() << 9, 244);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(NavLink$lambda(path, text, $changed));
    }
  }
  function MenuItems($composer, $changed) {
    _init_properties_NavHeader_kt__vdotjy();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-1997821060);
    if ($composer_0.shouldExecute_4fplh_k$(!($changed === 0), $changed & 1)) {
      NavLink('/', 'Home', $composer_0, 54);
      NavLink('/about', 'About', $composer_0, 54);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(MenuItems$lambda($changed));
    }
  }
  function ColorModeButton($composer, $changed) {
    _init_properties_NavHeader_kt__vdotjy();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-1514591533);
    if ($composer_0.shouldExecute_4fplh_k$(!($changed === 0), $changed & 1)) {
      var colorMode$delegate = Companion_getInstance_2().get_currentState_dmzs7c_k$($composer_0, 6);
      var tmp0 = $composer_0;
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_0.changed_ga7h3f_k$(colorMode$delegate);
      // Inline function 'kotlin.let' call
      var it = tmp0.rememberedValue_4dg93v_k$();
      var tmp;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ColorModeButton$lambda_1(colorMode$delegate);
        tmp0.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp_1 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(379015148, true, ColorModeButton$lambda_2(colorMode$delegate), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid_0 = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it_0 = $composer_1.rememberedValue_4dg93v_k$();
      var tmp_2;
      if (invalid_0 || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_0 = ComposableLambda$invoke$ref_97(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value_0);
        tmp_2 = value_0;
      } else {
        tmp_2 = it_0;
      }
      var tmp_3 = tmp_2;
      var tmp0_0 = (tmp_3 == null ? true : !(tmp_3 == null)) ? tmp_3 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      IconButton(tmp_1, tmp0_0, $composer_0, 48);
      var tmp_4 = Companion_getInstance_14().get_PreviousSibling_b9lu4i_k$();
      var tmp_5 = PopupPlacement_BottomRight_getInstance();
      Tooltip(tmp_4, 'Toggle color mode', null, null, tmp_5, false, null, null, 0, 0, null, null, $composer_0, 24624, 0, 4076);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(ColorModeButton$lambda_3($changed));
    }
  }
  function HamburgerButton(onClick, $composer, $changed) {
    _init_properties_NavHeader_kt__vdotjy();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(1392937556);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(onClick) ? 4 : 2);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 3) === 2), $dirty & 1)) {
      IconButton(onClick, ComposableSingletons$NavHeaderKt_getInstance().lambda$1953370459__1, $composer_0, 48 | 14 & $dirty);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(HamburgerButton$lambda(onClick, $changed));
    }
  }
  function CloseButton(onClick, $composer, $changed) {
    _init_properties_NavHeader_kt__vdotjy();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-313520251);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(onClick) ? 4 : 2);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 3) === 2), $dirty & 1)) {
      IconButton(onClick, ComposableSingletons$NavHeaderKt_getInstance().lambda$_1523961332_wzeq4z_1, $composer_0, 48 | 14 & $dirty);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(CloseButton$lambda(onClick, $changed));
    }
  }
  var SideMenuState_CLOSED_instance;
  var SideMenuState_OPEN_instance;
  var SideMenuState_CLOSING_instance;
  function values() {
    return [SideMenuState_CLOSED_getInstance(), SideMenuState_OPEN_getInstance(), SideMenuState_CLOSING_getInstance()];
  }
  function valueOf(value) {
    switch (value) {
      case 'CLOSED':
        return SideMenuState_CLOSED_getInstance();
      case 'OPEN':
        return SideMenuState_OPEN_getInstance();
      case 'CLOSING':
        return SideMenuState_CLOSING_getInstance();
      default:
        SideMenuState_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var SideMenuState_entriesInitialized;
  function SideMenuState_initEntries() {
    if (SideMenuState_entriesInitialized)
      return Unit_getInstance();
    SideMenuState_entriesInitialized = true;
    SideMenuState_CLOSED_instance = new SideMenuState('CLOSED', 0);
    SideMenuState_OPEN_instance = new SideMenuState('OPEN', 1);
    SideMenuState_CLOSING_instance = new SideMenuState('CLOSING', 2);
  }
  var $ENTRIES;
  function SideMenuState(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  protoOf(SideMenuState).close_1keygo_k$ = function () {
    var tmp;
    switch (this.get_ordinal_ip24qg_k$()) {
      case 0:
        tmp = SideMenuState_CLOSED_getInstance();
        break;
      case 1:
        tmp = SideMenuState_CLOSING_getInstance();
        break;
      case 2:
        tmp = SideMenuState_CLOSING_getInstance();
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  function NavHeader($composer, $changed) {
    _init_properties_NavHeader_kt__vdotjy();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-1367466133);
    if ($composer_0.shouldExecute_4fplh_k$(!($changed === 0), $changed & 1)) {
      var tmp = toModifier(get_NavHeaderStyle(), $composer_0, com_varabyte_kobweb_silk_style_CssStyle$stableprop_getter());
      var tmp_0 = CenterVertically_getInstance();
      Row(tmp, null, tmp_0, null, ComposableSingletons$NavHeaderKt_getInstance().lambda$_1680755538_b0xuuo_1, $composer_0, 24576 | com_varabyte_kobweb_compose_ui_Alignment_CenterVertically$stableprop_getter() << 6, 10);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(NavHeader$lambda($changed));
    }
  }
  function SideMenu(menuState, close, onAnimationEnd, $composer, $changed) {
    _init_properties_NavHeader_kt__vdotjy();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(1602891490);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changed_kpusro_k$(menuState.get_ordinal_ip24qg_k$()) ? 4 : 2);
    if (($changed & 48) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(close) ? 32 : 16);
    if (($changed & 384) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(onAnimationEnd) ? 256 : 128);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 147) === 146), $dirty & 1)) {
      var tmp = setVariable(Companion_getInstance_3(), OverlayVars_getInstance().get_BackgroundColor_qhx06s_k$(), Colors_getInstance().get_Transparent_cxh4g9_k$());
      var tmp0 = $composer_0;
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = ($dirty & 112) === 32;
      // Inline function 'kotlin.let' call
      var it = tmp0.rememberedValue_4dg93v_k$();
      var tmp_0;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = SideMenu$lambda(close);
        tmp0.updateRememberedValue_l1wh71_k$(value);
        tmp_0 = value;
      } else {
        tmp_0 = it;
      }
      var tmp_1 = tmp_0;
      var tmp$ret$3 = (tmp_1 == null ? true : !(tmp_1 == null)) ? tmp_1 : THROW_CCE();
      var tmp_2 = onClick(tmp, tmp$ret$3);
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(1729759500, true, SideMenu$lambda_0(menuState, onAnimationEnd, close), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid_0 = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it_0 = $composer_1.rememberedValue_4dg93v_k$();
      var tmp_3;
      if (invalid_0 || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_0 = ComposableLambda$invoke$ref_99(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value_0);
        tmp_3 = value_0;
      } else {
        tmp_3 = it_0;
      }
      var tmp_4 = tmp_3;
      var tmp0_0 = (tmp_4 == null ? true : !(tmp_4 == null)) ? tmp_4 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      Overlay(tmp_2, null, null, null, tmp0_0, $composer_0, 24576, 14);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(SideMenu$lambda_1(menuState, close, onAnimationEnd, $changed));
    }
  }
  function ComposableLambda$invoke$ref_90(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function ComposableSingletons$NavHeaderKt$lambda$1953370459$lambda($composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
      HamburgerIcon(null, $composer_0, 0, 1);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_91(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function ComposableSingletons$NavHeaderKt$lambda$_1523961332$lambda_qh8i0u($composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
      CloseIcon(null, $composer_0, 0, 1);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_92(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function ComposableSingletons$NavHeaderKt$lambda$_627169156$lambda_3r2dc4($composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
      var tmp = height(Companion_getInstance_3(), get_cssRem(2));
      // Inline function 'org.jetbrains.compose.web.css.Companion.Block' call
      Companion_getInstance_11();
      // Inline function 'org.jetbrains.compose.web.css.DisplayStyle' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = display(tmp, 'block');
      Image('/kobweb-logo.png', 'Kobweb Logo', tmp_0, null, null, null, null, null, null, null, $composer_0, 54, 1016);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_93(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$NavHeaderKt$lambda$119573681$lambda($this$Row, $composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
      MenuItems($composer_0, 0);
      ColorModeButton($composer_0, 0);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_94(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$NavHeaderKt$lambda$_2003027224$lambda_b6ed1b($this$Row, $composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
      // Inline function 'androidx.compose.runtime.cache' call
      // Inline function 'kotlin.let' call
      var it = $composer_0.rememberedValue_4dg93v_k$();
      var tmp;
      if (false || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = mutableStateOf(SideMenuState_CLOSED_getInstance());
        $composer_0.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var menuState$delegate = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      ColorModeButton($composer_0, 0);
      // Inline function 'androidx.compose.runtime.cache' call
      // Inline function 'kotlin.let' call
      var it_0 = $composer_0.rememberedValue_4dg93v_k$();
      var tmp_1;
      if (false || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_0 = ComposableSingletons$NavHeaderKt$lambda$_2003027224$lambda$lambda_nkvm16(menuState$delegate);
        $composer_0.updateRememberedValue_l1wh71_k$(value_0);
        tmp_1 = value_0;
      } else {
        tmp_1 = it_0;
      }
      var tmp_2 = tmp_1;
      var tmp$ret$7 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
      HamburgerButton(tmp$ret$7, $composer_0, 6);
      if (!invoke$lambda(menuState$delegate).equals(SideMenuState_CLOSED_getInstance())) {
        $composer_0.startReplaceGroup_5hh8aj_k$(2091825807);
        var tmp_3 = invoke$lambda(menuState$delegate);
        // Inline function 'androidx.compose.runtime.cache' call
        // Inline function 'kotlin.let' call
        var it_1 = $composer_0.rememberedValue_4dg93v_k$();
        var tmp_4;
        if (false || it_1 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value_1 = ComposableSingletons$NavHeaderKt$lambda$_2003027224$lambda$lambda_nkvm16_0(menuState$delegate);
          $composer_0.updateRememberedValue_l1wh71_k$(value_1);
          tmp_4 = value_1;
        } else {
          tmp_4 = it_1;
        }
        var tmp_5 = tmp_4;
        var tmp_6 = (tmp_5 == null ? true : !(tmp_5 == null)) ? tmp_5 : THROW_CCE();
        // Inline function 'androidx.compose.runtime.cache' call
        // Inline function 'kotlin.let' call
        var it_2 = $composer_0.rememberedValue_4dg93v_k$();
        var tmp_7;
        if (false || it_2 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value_2 = ComposableSingletons$NavHeaderKt$lambda$_2003027224$lambda$lambda_nkvm16_1(menuState$delegate);
          $composer_0.updateRememberedValue_l1wh71_k$(value_2);
          tmp_7 = value_2;
        } else {
          tmp_7 = it_2;
        }
        var tmp_8 = tmp_7;
        var tmp$ret$15 = (tmp_8 == null ? true : !(tmp_8 == null)) ? tmp_8 : THROW_CCE();
        SideMenu(tmp_3, tmp_6, tmp$ret$15, $composer_0, 432);
        $composer_0.endReplaceGroup_ek144q_k$();
      } else {
        $composer_0.startReplaceGroup_5hh8aj_k$(2087430906);
        $composer_0.endReplaceGroup_ek144q_k$();
      }
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function invoke$lambda($menuState$delegate) {
    // Inline function 'androidx.compose.runtime.getValue' call
    getLocalDelegateReference('menuState', KMutableProperty0, true);
    return $menuState$delegate.get_value_j01efc_k$();
  }
  function invoke$lambda_0($menuState$delegate, _set____db54di) {
    // Inline function 'androidx.compose.runtime.setValue' call
    getLocalDelegateReference('menuState', KMutableProperty0, true);
    $menuState$delegate.set_value_v1vabv_k$(_set____db54di);
    return Unit_getInstance();
  }
  function ComposableSingletons$NavHeaderKt$lambda$_2003027224$lambda$lambda_nkvm16($menuState$delegate) {
    return function () {
      invoke$lambda_0($menuState$delegate, SideMenuState_OPEN_getInstance());
      return Unit_getInstance();
    };
  }
  function ComposableSingletons$NavHeaderKt$lambda$_2003027224$lambda$lambda_nkvm16_0($menuState$delegate) {
    return function () {
      invoke$lambda_0($menuState$delegate, invoke$lambda($menuState$delegate).close_1keygo_k$());
      return Unit_getInstance();
    };
  }
  function ComposableSingletons$NavHeaderKt$lambda$_2003027224$lambda$lambda_nkvm16_1($menuState$delegate) {
    return function () {
      var tmp;
      if (invoke$lambda($menuState$delegate).equals(SideMenuState_CLOSING_getInstance())) {
        invoke$lambda_0($menuState$delegate, SideMenuState_CLOSED_getInstance());
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_95(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$NavHeaderKt$lambda$_1680755538$lambda_yr3qox($this$Row, $composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
      Link('https://kobweb.varabyte.com', null, null, null, null, null, null, ComposableSingletons$NavHeaderKt_getInstance().lambda$_627169156_walv9l_1, $composer_0, 12582918, 126);
      Spacer($composer_0, 0);
      var tmp = displayIfAtLeast(gap(Companion_getInstance_3(), get_cssRem(1.5)), Breakpoint_MD_getInstance());
      var tmp_0 = CenterVertically_getInstance();
      Row(tmp, null, tmp_0, null, ComposableSingletons$NavHeaderKt_getInstance().lambda$119573681__1, $composer_0, 24576 | com_varabyte_kobweb_compose_ui_Alignment_CenterVertically$stableprop_getter() << 6, 10);
      var tmp_1 = displayUntil(gap(fontSize(Companion_getInstance_3(), get_cssRem(1.5)), get_cssRem(1)), Breakpoint_MD_getInstance());
      var tmp_2 = CenterVertically_getInstance();
      Row(tmp_1, null, tmp_2, null, ComposableSingletons$NavHeaderKt_getInstance().lambda$_2003027224_ou05jk_1, $composer_0, 24576 | com_varabyte_kobweb_compose_ui_Alignment_CenterVertically$stableprop_getter() << 6, 10);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableLambda$invoke$ref_96(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function ComposableSingletons$NavHeaderKt$lambda$_526846255$lambda_vwceh0($this$Column, $composer, $changed) {
    var $composer_0 = $composer;
    if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
      MenuItems($composer_0, 0);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    return Unit_getInstance();
  }
  function ComposableSingletons$NavHeaderKt() {
    ComposableSingletons$NavHeaderKt_instance = this;
    var tmp = this;
    tmp.lambda$1953370459__1 = ComposableLambda$invoke$ref_90(composableLambdaInstance(1953370459, false, ComposableSingletons$NavHeaderKt$lambda$1953370459$lambda));
    var tmp_0 = this;
    tmp_0.lambda$_1523961332_wzeq4z_1 = ComposableLambda$invoke$ref_91(composableLambdaInstance(-1523961332, false, ComposableSingletons$NavHeaderKt$lambda$_1523961332$lambda_qh8i0u));
    var tmp_1 = this;
    tmp_1.lambda$_627169156_walv9l_1 = ComposableLambda$invoke$ref_92(composableLambdaInstance(-627169156, false, ComposableSingletons$NavHeaderKt$lambda$_627169156$lambda_3r2dc4));
    var tmp_2 = this;
    tmp_2.lambda$119573681__1 = ComposableLambda$invoke$ref_93(composableLambdaInstance(119573681, false, ComposableSingletons$NavHeaderKt$lambda$119573681$lambda));
    var tmp_3 = this;
    tmp_3.lambda$_2003027224_ou05jk_1 = ComposableLambda$invoke$ref_94(composableLambdaInstance(-2003027224, false, ComposableSingletons$NavHeaderKt$lambda$_2003027224$lambda_b6ed1b));
    var tmp_4 = this;
    tmp_4.lambda$_1680755538_b0xuuo_1 = ComposableLambda$invoke$ref_95(composableLambdaInstance(-1680755538, false, ComposableSingletons$NavHeaderKt$lambda$_1680755538$lambda_yr3qox));
    var tmp_5 = this;
    tmp_5.lambda$_526846255_k8mksf_1 = ComposableLambda$invoke$ref_96(composableLambdaInstance(-526846255, false, ComposableSingletons$NavHeaderKt$lambda$_526846255$lambda_vwceh0));
  }
  protoOf(ComposableSingletons$NavHeaderKt).get_lambda$1953370459_85v4xb_k$ = function () {
    return this.lambda$1953370459__1;
  };
  protoOf(ComposableSingletons$NavHeaderKt).get_lambda$_1523961332_h2wg3d_k$ = function () {
    return this.lambda$_1523961332_wzeq4z_1;
  };
  protoOf(ComposableSingletons$NavHeaderKt).get_lambda$_627169156_bo19th_k$ = function () {
    return this.lambda$_627169156_walv9l_1;
  };
  protoOf(ComposableSingletons$NavHeaderKt).get_lambda$119573681_r31dm6_k$ = function () {
    return this.lambda$119573681__1;
  };
  protoOf(ComposableSingletons$NavHeaderKt).get_lambda$_2003027224_1toof0_k$ = function () {
    return this.lambda$_2003027224_ou05jk_1;
  };
  protoOf(ComposableSingletons$NavHeaderKt).get_lambda$_1680755538_oulgxo_k$ = function () {
    return this.lambda$_1680755538_b0xuuo_1;
  };
  protoOf(ComposableSingletons$NavHeaderKt).get_lambda$_526846255_uq2nyb_k$ = function () {
    return this.lambda$_526846255_k8mksf_1;
  };
  var ComposableSingletons$NavHeaderKt_instance;
  function ComposableSingletons$NavHeaderKt_getInstance() {
    if (ComposableSingletons$NavHeaderKt_instance == null)
      new ComposableSingletons$NavHeaderKt();
    return ComposableSingletons$NavHeaderKt_instance;
  }
  function ColorModeButton$lambda($colorMode$delegate) {
    _init_properties_NavHeader_kt__vdotjy();
    // Inline function 'androidx.compose.runtime.getValue' call
    getLocalDelegateReference('colorMode', KMutableProperty0, true);
    return $colorMode$delegate.get_value_j01efc_k$();
  }
  function ColorModeButton$lambda_0($colorMode$delegate, _set____db54di) {
    _init_properties_NavHeader_kt__vdotjy();
    // Inline function 'androidx.compose.runtime.setValue' call
    getLocalDelegateReference('colorMode', KMutableProperty0, true);
    $colorMode$delegate.set_value_v1vabv_k$(_set____db54di);
    return Unit_getInstance();
  }
  function NavHeaderStyle$lambda($this$base) {
    _init_properties_NavHeader_kt__vdotjy();
    return padding(fillMaxWidth(Companion_getInstance_3()), get_cssRem(1));
  }
  function SideMenuSlideInAnim$lambda($this$Keyframes) {
    _init_properties_NavHeader_kt__vdotjy();
    $this$Keyframes.from_1urvt_k$(SideMenuSlideInAnim$lambda$lambda);
    $this$Keyframes.to_txs6jq_k$(SideMenuSlideInAnim$lambda$lambda_0);
    return Unit_getInstance();
  }
  function SideMenuSlideInAnim$lambda$lambda() {
    _init_properties_NavHeader_kt__vdotjy();
    return translateX(Companion_getInstance_3(), get_percent(100));
  }
  function SideMenuSlideInAnim$lambda$lambda_0() {
    _init_properties_NavHeader_kt__vdotjy();
    return Companion_getInstance_3();
  }
  function NavLink$lambda($path, $text, $$changed) {
    return function ($composer, $force) {
      NavLink($path, $text, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function MenuItems$lambda($$changed) {
    return function ($composer, $force) {
      MenuItems($composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function ColorModeButton$lambda_1($colorMode$delegate) {
    return function () {
      ColorModeButton$lambda_0($colorMode$delegate, ColorModeButton$lambda($colorMode$delegate).get_opposite_ywslzk_k$());
      return Unit_getInstance();
    };
  }
  function ColorModeButton$lambda_2($colorMode$delegate) {
    return function ($composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 3) === 2), $changed & 1)) {
        var tmp_0;
        if (ColorModeButton$lambda($colorMode$delegate).get_isLight_zemp0j_k$()) {
          $composer_0.startReplaceGroup_5hh8aj_k$(-838661866);
          MoonIcon(null, $composer_0, 0, 1);
          $composer_0.endReplaceGroup_ek144q_k$();
          tmp_0 = Unit_getInstance();
        } else {
          $composer_0.startReplaceGroup_5hh8aj_k$(-838661355);
          SunIcon(null, $composer_0, 0, 1);
          $composer_0.endReplaceGroup_ek144q_k$();
          tmp_0 = Unit_getInstance();
        }
        tmp = tmp_0;
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_97(p0) {
    return function (_this__u8e3s4, p0_0) {
      return p0.invoke_z8di7s_k$(_this__u8e3s4, p0_0);
    };
  }
  function ColorModeButton$lambda_3($$changed) {
    return function ($composer, $force) {
      ColorModeButton($composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function HamburgerButton$lambda($onClick, $$changed) {
    return function ($composer, $force) {
      HamburgerButton($onClick, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function CloseButton$lambda($onClick, $$changed) {
    return function ($composer, $force) {
      CloseButton($onClick, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function NavHeader$lambda($$changed) {
    return function ($composer, $force) {
      NavHeader($composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function SideMenu$lambda($close) {
    return function (it) {
      $close();
      return Unit_getInstance();
    };
  }
  function SideMenu$lambda$lambda(it) {
    _init_properties_NavHeader_kt__vdotjy();
    it.stopPropagation_5qf8uy_k$();
    return Unit_getInstance();
  }
  function SideMenu$lambda$lambda_0($onAnimationEnd) {
    return function (it) {
      $onAnimationEnd();
      return Unit_getInstance();
    };
  }
  function SideMenu$lambda$lambda$lambda($close) {
    return function () {
      $close();
      return Unit_getInstance();
    };
  }
  function SideMenu$lambda$lambda_1($close) {
    return function ($this$Column, $composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
        // Inline function 'androidx.compose.runtime.cache' call
        var invalid = $composer_0.changed_ga7h3f_k$($close);
        // Inline function 'kotlin.let' call
        var it = $composer_0.rememberedValue_4dg93v_k$();
        var tmp_0;
        if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value = SideMenu$lambda$lambda$lambda($close);
          $composer_0.updateRememberedValue_l1wh71_k$(value);
          tmp_0 = value;
        } else {
          tmp_0 = it;
        }
        var tmp_1 = tmp_0;
        var tmp$ret$3 = (tmp_1 == null ? true : !(tmp_1 == null)) ? tmp_1 : THROW_CCE();
        CloseButton(tmp$ret$3, $composer_0, 0);
        var tmp_2 = fontSize(gap(padding_2(Companion_getInstance_3(), VOID, get_cssRem(0.75)), get_cssRem(1.5)), get_cssRem(1.4));
        var tmp_3 = End_getInstance();
        Column(tmp_2, null, tmp_3, null, ComposableSingletons$NavHeaderKt_getInstance().lambda$_526846255_k8mksf_1, $composer_0, 24576 | com_varabyte_kobweb_compose_ui_Alignment_End$stableprop_getter() << 6, 10);
        tmp = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_98(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function SideMenu$lambda_0($menuState, $onAnimationEnd, $close) {
    return function ($this$Overlay, $composer, $changed) {
      var $composer_0 = $composer;
      var $dirty = $changed;
      var tmp;
      if (($changed & 6) === 0) {
        $dirty = $dirty | ($composer_0.changed_ga7h3f_k$($this$Overlay) ? 4 : 2);
        tmp = Unit_getInstance();
      }
      var tmp_0;
      if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 19) === 18), $dirty & 1)) {
        $composer_0.startMovableGroup_clfloq_k$(146537953, $menuState);
        var tmp_1 = backgroundColor(gap(padding_0($this$Overlay.align_s6rwef_k$(width(fillMaxHeight(Companion_getInstance_3()), clamp(get_cssRem(8), get_percent(33), get_cssRem(10))), CenterEnd_getInstance()), get_cssRem(1), get_cssRem(1)), get_cssRem(1.5)), toSitePalette(Companion_getInstance_2().get_current_2iudd5_k$($composer_0, 6)).get_nearBackground_c1s3l_k$());
        var tmp_2 = get_SideMenuSlideInAnim();
        var tmp_3 = get_ms(200);
        var tmp_4;
        if ($menuState.equals(SideMenuState_OPEN_getInstance())) {
          // Inline function 'org.jetbrains.compose.web.css.Companion.EaseOut' call
          Companion_getInstance_15();
          // Inline function 'org.jetbrains.compose.web.css.AnimationTimingFunction' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_4 = 'ease-out';
        } else {
          // Inline function 'org.jetbrains.compose.web.css.Companion.EaseIn' call
          Companion_getInstance_15();
          // Inline function 'org.jetbrains.compose.web.css.AnimationTimingFunction' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_4 = 'ease-in';
        }
        var tmp_5 = tmp_4;
        var tmp_6;
        if ($menuState.equals(SideMenuState_OPEN_getInstance())) {
          // Inline function 'org.jetbrains.compose.web.css.Companion.Normal' call
          Companion_getInstance_16();
          // Inline function 'org.jetbrains.compose.web.css.AnimationDirection' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_6 = 'normal';
        } else {
          // Inline function 'org.jetbrains.compose.web.css.Companion.Reverse' call
          Companion_getInstance_16();
          // Inline function 'org.jetbrains.compose.web.css.AnimationDirection' call
          // Inline function 'kotlin.js.unsafeCast' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_6 = 'reverse';
        }
        var tmp_7 = tmp_6;
        // Inline function 'org.jetbrains.compose.web.css.Companion.Forwards' call
        Companion_getInstance_17();
        // Inline function 'org.jetbrains.compose.web.css.AnimationFillMode' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var tmp_8 = 'forwards';
        var tmp_9 = borderRadius_0(animation(tmp_1, [toAnimation(tmp_2, tmp_3, tmp_5, null, null, tmp_7, tmp_8, null, $composer_0, com_varabyte_kobweb_silk_style_animation_Keyframes$stableprop_getter(), 76)]), get_cssRem(2));
        // Inline function 'androidx.compose.runtime.cache' call
        // Inline function 'kotlin.let' call
        var it = $composer_0.rememberedValue_4dg93v_k$();
        var tmp_10;
        if (false || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value = SideMenu$lambda$lambda;
          $composer_0.updateRememberedValue_l1wh71_k$(value);
          tmp_10 = value;
        } else {
          tmp_10 = it;
        }
        var tmp_11 = tmp_10;
        var tmp$ret$23 = (tmp_11 == null ? true : !(tmp_11 == null)) ? tmp_11 : THROW_CCE();
        var tmp_12 = onClick(tmp_9, tmp$ret$23);
        // Inline function 'androidx.compose.runtime.cache' call
        var invalid = $composer_0.changed_ga7h3f_k$($onAnimationEnd);
        // Inline function 'kotlin.let' call
        var it_0 = $composer_0.rememberedValue_4dg93v_k$();
        var tmp_13;
        if (invalid || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value_0 = SideMenu$lambda$lambda_0($onAnimationEnd);
          $composer_0.updateRememberedValue_l1wh71_k$(value_0);
          tmp_13 = value_0;
        } else {
          tmp_13 = it_0;
        }
        var tmp_14 = tmp_13;
        var tmp$ret$27 = (tmp_14 == null ? true : !(tmp_14 == null)) ? tmp_14 : THROW_CCE();
        var tmp_15 = onAnimationEnd(tmp_12, tmp$ret$27);
        var tmp_16 = End_getInstance();
        // Inline function 'kotlin.run' call
        var dispatchReceiver = rememberComposableLambda(-828516760, true, SideMenu$lambda$lambda_1($close), $composer_0, 54);
        // Inline function 'androidx.compose.runtime.remember' call
        var $composer_1 = $composer_0;
        sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
        // Inline function 'androidx.compose.runtime.cache' call
        var invalid_0 = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
        // Inline function 'kotlin.let' call
        var it_1 = $composer_1.rememberedValue_4dg93v_k$();
        var tmp_17;
        if (invalid_0 || it_1 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value_1 = ComposableLambda$invoke$ref_98(dispatchReceiver);
          $composer_1.updateRememberedValue_l1wh71_k$(value_1);
          tmp_17 = value_1;
        } else {
          tmp_17 = it_1;
        }
        var tmp_18 = tmp_17;
        var tmp0 = (tmp_18 == null ? true : !(tmp_18 == null)) ? tmp_18 : THROW_CCE();
        sourceInformationMarkerEnd($composer_1);
        Column(tmp_15, null, tmp_16, null, tmp0, $composer_0, 24576 | com_varabyte_kobweb_compose_ui_Alignment_End$stableprop_getter() << 6, 10);
        $composer_0.endMovableGroup_kd2hcs_k$();
        tmp_0 = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp_0 = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_99(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function SideMenu$lambda_1($menuState, $close, $onAnimationEnd, $$changed) {
    return function ($composer, $force) {
      SideMenu($menuState, $close, $onAnimationEnd, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function SideMenuState_CLOSED_getInstance() {
    SideMenuState_initEntries();
    return SideMenuState_CLOSED_instance;
  }
  function SideMenuState_OPEN_getInstance() {
    SideMenuState_initEntries();
    return SideMenuState_OPEN_instance;
  }
  function SideMenuState_CLOSING_getInstance() {
    SideMenuState_initEntries();
    return SideMenuState_CLOSING_instance;
  }
  var properties_initialized_NavHeader_kt_f5zrgg;
  function _init_properties_NavHeader_kt__vdotjy() {
    if (!properties_initialized_NavHeader_kt_f5zrgg) {
      properties_initialized_NavHeader_kt_f5zrgg = true;
      var tmp = Companion_getInstance_6();
      NavHeaderStyle = base(tmp, VOID, NavHeaderStyle$lambda);
      SideMenuSlideInAnim = new Keyframes(SideMenuSlideInAnim$lambda);
    }
  }
  function IconButton(onClick, content, $composer, $changed) {
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-1471203443);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(onClick) ? 4 : 2);
    if (($changed & 48) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(content) ? 32 : 16);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 19) === 18), $dirty & 1)) {
      var tmp0 = $composer_0;
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = ($dirty & 14) === 4;
      // Inline function 'kotlin.let' call
      var it = tmp0.rememberedValue_4dg93v_k$();
      var tmp;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = IconButton$lambda(onClick);
        tmp0.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp_1 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      var tmp_2 = setVariable(Companion_getInstance_3(), ButtonVars_getInstance().get_FontSize_oos3dz_k$(), get_em(1));
      var tmp_3 = get_CircleButtonVariant().then_9h6e8h_k$(get_UncoloredButtonVariant());
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(669229949, true, IconButton$lambda_0(content), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid_0 = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it_0 = $composer_1.rememberedValue_4dg93v_k$();
      var tmp_4;
      if (invalid_0 || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_0 = ComposableLambda$invoke$ref_100(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value_0);
        tmp_4 = value_0;
      } else {
        tmp_4 = it_0;
      }
      var tmp_5 = tmp_4;
      var tmp0_0 = (tmp_5 == null ? true : !(tmp_5 == null)) ? tmp_5 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      Button(tmp_1, tmp_2, tmp_3, null, false, null, null, null, null, tmp0_0, $composer_0, 805306368 | com_varabyte_kobweb_silk_style_CssStyleVariant$stableprop_getter() << 6, 504);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(IconButton$lambda_1(onClick, content, $changed));
    }
  }
  function IconButton$lambda($onClick) {
    return function (it) {
      $onClick();
      return Unit_getInstance();
    };
  }
  function IconButton$lambda_0($content) {
    return function ($this$Button, $composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
        tmp = $content($composer_0, 0);
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_100(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function IconButton$lambda_1($onClick, $content, $$changed) {
    return function ($composer, $force) {
      IconButton($onClick, $content, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function MoviesRepository() {
  }
  var org_example_app_data_model_MovieResponse_$serializer$stable;
  var org_example_app_data_model_MovieResponse$stable;
  var org_example_app_data_model_Movie_$serializer$stable;
  var org_example_app_data_model_Movie$stable;
  function _get_$childSerializers__r2zwns($this) {
    return $this.$childSerializers_1;
  }
  function MovieResponse$Companion$$childSerializers$_anonymous__iclfbt() {
    return new ArrayListSerializer($serializer_getInstance_0());
  }
  function Companion() {
    Companion_instance = this;
    var tmp = this;
    var tmp_0 = LazyThreadSafetyMode_PUBLICATION_getInstance();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.$childSerializers_1 = [null, lazy(tmp_0, MovieResponse$Companion$$childSerializers$_anonymous__iclfbt), null, null];
  }
  protoOf(Companion).serializer_9w0wvi_k$ = function () {
    return $serializer_getInstance();
  };
  var Companion_instance;
  function Companion_getInstance_20() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function $serializer() {
    $serializer_instance = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('org.example.app.data.model.MovieResponse', this, 4);
    tmp0_serialDesc.addElement_5pzumi_k$('page', false);
    tmp0_serialDesc.addElement_5pzumi_k$('results', false);
    tmp0_serialDesc.addElement_5pzumi_k$('total_pages', false);
    tmp0_serialDesc.addElement_5pzumi_k$('total_results', false);
    this.descriptor_1 = tmp0_serialDesc;
  }
  protoOf($serializer).serialize_n5s5nn_k$ = function (encoder, value) {
    var tmp0_desc = this.descriptor_1;
    var tmp1_output = encoder.beginStructure_yljocp_k$(tmp0_desc);
    var tmp2_cached = Companion_getInstance_20().$childSerializers_1;
    tmp1_output.encodeIntElement_krhhce_k$(tmp0_desc, 0, value.page_1);
    tmp1_output.encodeSerializableElement_isqxcl_k$(tmp0_desc, 1, tmp2_cached[1].get_value_j01efc_k$(), value.results_1);
    tmp1_output.encodeIntElement_krhhce_k$(tmp0_desc, 2, value.totalPages_1);
    tmp1_output.encodeIntElement_krhhce_k$(tmp0_desc, 3, value.totalResults_1);
    tmp1_output.endStructure_1xqz0n_k$(tmp0_desc);
  };
  protoOf($serializer).serialize_5ase3y_k$ = function (encoder, value) {
    return this.serialize_n5s5nn_k$(encoder, value instanceof MovieResponse ? value : THROW_CCE());
  };
  protoOf($serializer).deserialize_sy6x50_k$ = function (decoder) {
    var tmp0_desc = this.descriptor_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = 0;
    var tmp5_local1 = null;
    var tmp6_local2 = 0;
    var tmp7_local3 = 0;
    var tmp8_input = decoder.beginStructure_yljocp_k$(tmp0_desc);
    var tmp9_cached = Companion_getInstance_20().$childSerializers_1;
    if (tmp8_input.decodeSequentially_xlblqy_k$()) {
      tmp4_local0 = tmp8_input.decodeIntElement_941u6a_k$(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp8_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 1, tmp9_cached[1].get_value_j01efc_k$(), tmp5_local1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp8_input.decodeIntElement_941u6a_k$(tmp0_desc, 2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp8_input.decodeIntElement_941u6a_k$(tmp0_desc, 3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp8_input.decodeElementIndex_bstkhp_k$(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp8_input.decodeIntElement_941u6a_k$(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp8_input.decodeSerializableElement_uahnnv_k$(tmp0_desc, 1, tmp9_cached[1].get_value_j01efc_k$(), tmp5_local1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp8_input.decodeIntElement_941u6a_k$(tmp0_desc, 2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp8_input.decodeIntElement_941u6a_k$(tmp0_desc, 3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp8_input.endStructure_1xqz0n_k$(tmp0_desc);
    return MovieResponse_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, null);
  };
  protoOf($serializer).get_descriptor_wjt6a0_k$ = function () {
    return this.descriptor_1;
  };
  protoOf($serializer).childSerializers_5ghqw5_k$ = function () {
    var tmp0_cached = Companion_getInstance_20().$childSerializers_1;
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [IntSerializer_getInstance(), tmp0_cached[1].get_value_j01efc_k$(), IntSerializer_getInstance(), IntSerializer_getInstance()];
  };
  var $serializer_instance;
  function $serializer_getInstance() {
    if ($serializer_instance == null)
      new $serializer();
    return $serializer_instance;
  }
  function MovieResponse_init_$Init$(seen0, page, results, totalPages, totalResults, serializationConstructorMarker, $this) {
    if (!(15 === (15 & seen0))) {
      throwMissingFieldException(seen0, 15, $serializer_getInstance().descriptor_1);
    }
    $this.page_1 = page;
    $this.results_1 = results;
    $this.totalPages_1 = totalPages;
    $this.totalResults_1 = totalResults;
    return $this;
  }
  function MovieResponse_init_$Create$(seen0, page, results, totalPages, totalResults, serializationConstructorMarker) {
    return MovieResponse_init_$Init$(seen0, page, results, totalPages, totalResults, serializationConstructorMarker, objectCreate(protoOf(MovieResponse)));
  }
  function MovieResponse(page, results, totalPages, totalResults) {
    Companion_getInstance_20();
    this.page_1 = page;
    this.results_1 = results;
    this.totalPages_1 = totalPages;
    this.totalResults_1 = totalResults;
  }
  protoOf(MovieResponse).get_page_wos8go_k$ = function () {
    return this.page_1;
  };
  protoOf(MovieResponse).get_results_jf06j1_k$ = function () {
    return this.results_1;
  };
  protoOf(MovieResponse).get_totalPages_w2t47r_k$ = function () {
    return this.totalPages_1;
  };
  protoOf(MovieResponse).get_totalResults_vvh10b_k$ = function () {
    return this.totalResults_1;
  };
  protoOf(MovieResponse).component1_7eebsc_k$ = function () {
    return this.page_1;
  };
  protoOf(MovieResponse).component2_7eebsb_k$ = function () {
    return this.results_1;
  };
  protoOf(MovieResponse).component3_7eebsa_k$ = function () {
    return this.totalPages_1;
  };
  protoOf(MovieResponse).component4_7eebs9_k$ = function () {
    return this.totalResults_1;
  };
  protoOf(MovieResponse).copy_ejbstm_k$ = function (page, results, totalPages, totalResults) {
    return new MovieResponse(page, results, totalPages, totalResults);
  };
  protoOf(MovieResponse).copy$default_s8feem_k$ = function (page, results, totalPages, totalResults, $super) {
    page = page === VOID ? this.page_1 : page;
    results = results === VOID ? this.results_1 : results;
    totalPages = totalPages === VOID ? this.totalPages_1 : totalPages;
    totalResults = totalResults === VOID ? this.totalResults_1 : totalResults;
    return $super === VOID ? this.copy_ejbstm_k$(page, results, totalPages, totalResults) : $super.copy_ejbstm_k$.call(this, page, results, totalPages, totalResults);
  };
  protoOf(MovieResponse).toString = function () {
    return 'MovieResponse(page=' + this.page_1 + ', results=' + toString(this.results_1) + ', totalPages=' + this.totalPages_1 + ', totalResults=' + this.totalResults_1 + ')';
  };
  protoOf(MovieResponse).hashCode = function () {
    var result = this.page_1;
    result = imul(result, 31) + hashCode(this.results_1) | 0;
    result = imul(result, 31) + this.totalPages_1 | 0;
    result = imul(result, 31) + this.totalResults_1 | 0;
    return result;
  };
  protoOf(MovieResponse).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MovieResponse))
      return false;
    var tmp0_other_with_cast = other instanceof MovieResponse ? other : THROW_CCE();
    if (!(this.page_1 === tmp0_other_with_cast.page_1))
      return false;
    if (!equals(this.results_1, tmp0_other_with_cast.results_1))
      return false;
    if (!(this.totalPages_1 === tmp0_other_with_cast.totalPages_1))
      return false;
    if (!(this.totalResults_1 === tmp0_other_with_cast.totalResults_1))
      return false;
    return true;
  };
  function Companion_0() {
    Companion_instance_0 = this;
  }
  protoOf(Companion_0).serializer_9w0wvi_k$ = function () {
    return $serializer_getInstance_0();
  };
  var Companion_instance_0;
  function Companion_getInstance_21() {
    if (Companion_instance_0 == null)
      new Companion_0();
    return Companion_instance_0;
  }
  function $serializer_0() {
    $serializer_instance_0 = this;
    var tmp0_serialDesc = new PluginGeneratedSerialDescriptor('org.example.app.data.model.Movie', this, 7);
    tmp0_serialDesc.addElement_5pzumi_k$('id', false);
    tmp0_serialDesc.addElement_5pzumi_k$('title', false);
    tmp0_serialDesc.addElement_5pzumi_k$('poster_path', true);
    tmp0_serialDesc.addElement_5pzumi_k$('release_date', true);
    tmp0_serialDesc.addElement_5pzumi_k$('overview', false);
    tmp0_serialDesc.addElement_5pzumi_k$('adult', true);
    tmp0_serialDesc.addElement_5pzumi_k$('backdropPath', true);
    this.descriptor_1 = tmp0_serialDesc;
  }
  protoOf($serializer_0).serialize_9qiy5a_k$ = function (encoder, value) {
    var tmp0_desc = this.descriptor_1;
    var tmp1_output = encoder.beginStructure_yljocp_k$(tmp0_desc);
    tmp1_output.encodeIntElement_krhhce_k$(tmp0_desc, 0, value.id_1);
    tmp1_output.encodeStringElement_1n5wu2_k$(tmp0_desc, 1, value.title_1);
    if (tmp1_output.shouldEncodeElementDefault_x8eyid_k$(tmp0_desc, 2) ? true : !(value.posterPath_1 == null)) {
      tmp1_output.encodeNullableSerializableElement_5lquiv_k$(tmp0_desc, 2, StringSerializer_getInstance(), value.posterPath_1);
    }
    if (tmp1_output.shouldEncodeElementDefault_x8eyid_k$(tmp0_desc, 3) ? true : !(value.releaseDate_1 == null)) {
      tmp1_output.encodeNullableSerializableElement_5lquiv_k$(tmp0_desc, 3, StringSerializer_getInstance(), value.releaseDate_1);
    }
    tmp1_output.encodeStringElement_1n5wu2_k$(tmp0_desc, 4, value.overview_1);
    if (tmp1_output.shouldEncodeElementDefault_x8eyid_k$(tmp0_desc, 5) ? true : !(value.adult_1 === false)) {
      tmp1_output.encodeBooleanElement_ydht7q_k$(tmp0_desc, 5, value.adult_1);
    }
    if (tmp1_output.shouldEncodeElementDefault_x8eyid_k$(tmp0_desc, 6) ? true : !(value.backdropPath_1 == null)) {
      tmp1_output.encodeNullableSerializableElement_5lquiv_k$(tmp0_desc, 6, StringSerializer_getInstance(), value.backdropPath_1);
    }
    tmp1_output.endStructure_1xqz0n_k$(tmp0_desc);
  };
  protoOf($serializer_0).serialize_5ase3y_k$ = function (encoder, value) {
    return this.serialize_9qiy5a_k$(encoder, value instanceof Movie ? value : THROW_CCE());
  };
  protoOf($serializer_0).deserialize_sy6x50_k$ = function (decoder) {
    var tmp0_desc = this.descriptor_1;
    var tmp1_flag = true;
    var tmp2_index = 0;
    var tmp3_bitMask0 = 0;
    var tmp4_local0 = 0;
    var tmp5_local1 = null;
    var tmp6_local2 = null;
    var tmp7_local3 = null;
    var tmp8_local4 = null;
    var tmp9_local5 = false;
    var tmp10_local6 = null;
    var tmp11_input = decoder.beginStructure_yljocp_k$(tmp0_desc);
    if (tmp11_input.decodeSequentially_xlblqy_k$()) {
      tmp4_local0 = tmp11_input.decodeIntElement_941u6a_k$(tmp0_desc, 0);
      tmp3_bitMask0 = tmp3_bitMask0 | 1;
      tmp5_local1 = tmp11_input.decodeStringElement_3oenpg_k$(tmp0_desc, 1);
      tmp3_bitMask0 = tmp3_bitMask0 | 2;
      tmp6_local2 = tmp11_input.decodeNullableSerializableElement_k2y6ab_k$(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
      tmp3_bitMask0 = tmp3_bitMask0 | 4;
      tmp7_local3 = tmp11_input.decodeNullableSerializableElement_k2y6ab_k$(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
      tmp3_bitMask0 = tmp3_bitMask0 | 8;
      tmp8_local4 = tmp11_input.decodeStringElement_3oenpg_k$(tmp0_desc, 4);
      tmp3_bitMask0 = tmp3_bitMask0 | 16;
      tmp9_local5 = tmp11_input.decodeBooleanElement_vuyhtj_k$(tmp0_desc, 5);
      tmp3_bitMask0 = tmp3_bitMask0 | 32;
      tmp10_local6 = tmp11_input.decodeNullableSerializableElement_k2y6ab_k$(tmp0_desc, 6, StringSerializer_getInstance(), tmp10_local6);
      tmp3_bitMask0 = tmp3_bitMask0 | 64;
    } else
      while (tmp1_flag) {
        tmp2_index = tmp11_input.decodeElementIndex_bstkhp_k$(tmp0_desc);
        switch (tmp2_index) {
          case -1:
            tmp1_flag = false;
            break;
          case 0:
            tmp4_local0 = tmp11_input.decodeIntElement_941u6a_k$(tmp0_desc, 0);
            tmp3_bitMask0 = tmp3_bitMask0 | 1;
            break;
          case 1:
            tmp5_local1 = tmp11_input.decodeStringElement_3oenpg_k$(tmp0_desc, 1);
            tmp3_bitMask0 = tmp3_bitMask0 | 2;
            break;
          case 2:
            tmp6_local2 = tmp11_input.decodeNullableSerializableElement_k2y6ab_k$(tmp0_desc, 2, StringSerializer_getInstance(), tmp6_local2);
            tmp3_bitMask0 = tmp3_bitMask0 | 4;
            break;
          case 3:
            tmp7_local3 = tmp11_input.decodeNullableSerializableElement_k2y6ab_k$(tmp0_desc, 3, StringSerializer_getInstance(), tmp7_local3);
            tmp3_bitMask0 = tmp3_bitMask0 | 8;
            break;
          case 4:
            tmp8_local4 = tmp11_input.decodeStringElement_3oenpg_k$(tmp0_desc, 4);
            tmp3_bitMask0 = tmp3_bitMask0 | 16;
            break;
          case 5:
            tmp9_local5 = tmp11_input.decodeBooleanElement_vuyhtj_k$(tmp0_desc, 5);
            tmp3_bitMask0 = tmp3_bitMask0 | 32;
            break;
          case 6:
            tmp10_local6 = tmp11_input.decodeNullableSerializableElement_k2y6ab_k$(tmp0_desc, 6, StringSerializer_getInstance(), tmp10_local6);
            tmp3_bitMask0 = tmp3_bitMask0 | 64;
            break;
          default:
            throw UnknownFieldException_init_$Create$(tmp2_index);
        }
      }
    tmp11_input.endStructure_1xqz0n_k$(tmp0_desc);
    return Movie_init_$Create$(tmp3_bitMask0, tmp4_local0, tmp5_local1, tmp6_local2, tmp7_local3, tmp8_local4, tmp9_local5, tmp10_local6, null);
  };
  protoOf($serializer_0).get_descriptor_wjt6a0_k$ = function () {
    return this.descriptor_1;
  };
  protoOf($serializer_0).childSerializers_5ghqw5_k$ = function () {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [IntSerializer_getInstance(), StringSerializer_getInstance(), get_nullable(StringSerializer_getInstance()), get_nullable(StringSerializer_getInstance()), StringSerializer_getInstance(), BooleanSerializer_getInstance(), get_nullable(StringSerializer_getInstance())];
  };
  var $serializer_instance_0;
  function $serializer_getInstance_0() {
    if ($serializer_instance_0 == null)
      new $serializer_0();
    return $serializer_instance_0;
  }
  function Movie_init_$Init$(seen0, id, title, posterPath, releaseDate, overview, adult, backdropPath, serializationConstructorMarker, $this) {
    if (!(19 === (19 & seen0))) {
      throwMissingFieldException(seen0, 19, $serializer_getInstance_0().descriptor_1);
    }
    $this.id_1 = id;
    $this.title_1 = title;
    if (0 === (seen0 & 4))
      $this.posterPath_1 = null;
    else
      $this.posterPath_1 = posterPath;
    if (0 === (seen0 & 8))
      $this.releaseDate_1 = null;
    else
      $this.releaseDate_1 = releaseDate;
    $this.overview_1 = overview;
    if (0 === (seen0 & 32))
      $this.adult_1 = false;
    else
      $this.adult_1 = adult;
    if (0 === (seen0 & 64))
      $this.backdropPath_1 = null;
    else
      $this.backdropPath_1 = backdropPath;
    return $this;
  }
  function Movie_init_$Create$(seen0, id, title, posterPath, releaseDate, overview, adult, backdropPath, serializationConstructorMarker) {
    return Movie_init_$Init$(seen0, id, title, posterPath, releaseDate, overview, adult, backdropPath, serializationConstructorMarker, objectCreate(protoOf(Movie)));
  }
  function Movie(id, title, posterPath, releaseDate, overview, adult, backdropPath) {
    Companion_getInstance_21();
    posterPath = posterPath === VOID ? null : posterPath;
    releaseDate = releaseDate === VOID ? null : releaseDate;
    adult = adult === VOID ? false : adult;
    backdropPath = backdropPath === VOID ? null : backdropPath;
    this.id_1 = id;
    this.title_1 = title;
    this.posterPath_1 = posterPath;
    this.releaseDate_1 = releaseDate;
    this.overview_1 = overview;
    this.adult_1 = adult;
    this.backdropPath_1 = backdropPath;
  }
  protoOf(Movie).get_id_kntnx8_k$ = function () {
    return this.id_1;
  };
  protoOf(Movie).get_title_iz32un_k$ = function () {
    return this.title_1;
  };
  protoOf(Movie).get_posterPath_f2u6qj_k$ = function () {
    return this.posterPath_1;
  };
  protoOf(Movie).get_releaseDate_hexuy4_k$ = function () {
    return this.releaseDate_1;
  };
  protoOf(Movie).get_overview_n1bike_k$ = function () {
    return this.overview_1;
  };
  protoOf(Movie).get_adult_iojte9_k$ = function () {
    return this.adult_1;
  };
  protoOf(Movie).get_backdropPath_gktl3w_k$ = function () {
    return this.backdropPath_1;
  };
  protoOf(Movie).component1_7eebsc_k$ = function () {
    return this.id_1;
  };
  protoOf(Movie).component2_7eebsb_k$ = function () {
    return this.title_1;
  };
  protoOf(Movie).component3_7eebsa_k$ = function () {
    return this.posterPath_1;
  };
  protoOf(Movie).component4_7eebs9_k$ = function () {
    return this.releaseDate_1;
  };
  protoOf(Movie).component5_7eebs8_k$ = function () {
    return this.overview_1;
  };
  protoOf(Movie).component6_7eebs7_k$ = function () {
    return this.adult_1;
  };
  protoOf(Movie).component7_7eebs6_k$ = function () {
    return this.backdropPath_1;
  };
  protoOf(Movie).copy_wlbx77_k$ = function (id, title, posterPath, releaseDate, overview, adult, backdropPath) {
    return new Movie(id, title, posterPath, releaseDate, overview, adult, backdropPath);
  };
  protoOf(Movie).copy$default_d7myw3_k$ = function (id, title, posterPath, releaseDate, overview, adult, backdropPath, $super) {
    id = id === VOID ? this.id_1 : id;
    title = title === VOID ? this.title_1 : title;
    posterPath = posterPath === VOID ? this.posterPath_1 : posterPath;
    releaseDate = releaseDate === VOID ? this.releaseDate_1 : releaseDate;
    overview = overview === VOID ? this.overview_1 : overview;
    adult = adult === VOID ? this.adult_1 : adult;
    backdropPath = backdropPath === VOID ? this.backdropPath_1 : backdropPath;
    return $super === VOID ? this.copy_wlbx77_k$(id, title, posterPath, releaseDate, overview, adult, backdropPath) : $super.copy_wlbx77_k$.call(this, id, title, posterPath, releaseDate, overview, adult, backdropPath);
  };
  protoOf(Movie).toString = function () {
    return 'Movie(id=' + this.id_1 + ', title=' + this.title_1 + ', posterPath=' + this.posterPath_1 + ', releaseDate=' + this.releaseDate_1 + ', overview=' + this.overview_1 + ', adult=' + this.adult_1 + ', backdropPath=' + this.backdropPath_1 + ')';
  };
  protoOf(Movie).hashCode = function () {
    var result = this.id_1;
    result = imul(result, 31) + getStringHashCode(this.title_1) | 0;
    result = imul(result, 31) + (this.posterPath_1 == null ? 0 : getStringHashCode(this.posterPath_1)) | 0;
    result = imul(result, 31) + (this.releaseDate_1 == null ? 0 : getStringHashCode(this.releaseDate_1)) | 0;
    result = imul(result, 31) + getStringHashCode(this.overview_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.adult_1) | 0;
    result = imul(result, 31) + (this.backdropPath_1 == null ? 0 : getStringHashCode(this.backdropPath_1)) | 0;
    return result;
  };
  protoOf(Movie).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Movie))
      return false;
    var tmp0_other_with_cast = other instanceof Movie ? other : THROW_CCE();
    if (!(this.id_1 === tmp0_other_with_cast.id_1))
      return false;
    if (!(this.title_1 === tmp0_other_with_cast.title_1))
      return false;
    if (!(this.posterPath_1 == tmp0_other_with_cast.posterPath_1))
      return false;
    if (!(this.releaseDate_1 == tmp0_other_with_cast.releaseDate_1))
      return false;
    if (!(this.overview_1 === tmp0_other_with_cast.overview_1))
      return false;
    if (!(this.adult_1 === tmp0_other_with_cast.adult_1))
      return false;
    if (!(this.backdropPath_1 == tmp0_other_with_cast.backdropPath_1))
      return false;
    return true;
  };
  function org_example_app_data_model_MovieResponse_$serializer$stableprop_getter() {
    return org_example_app_data_model_MovieResponse_$serializer$stable;
  }
  function org_example_app_data_model_MovieResponse$stableprop_getter() {
    return org_example_app_data_model_MovieResponse$stable;
  }
  function org_example_app_data_model_Movie_$serializer$stableprop_getter() {
    return org_example_app_data_model_Movie_$serializer$stable;
  }
  function org_example_app_data_model_Movie$stableprop_getter() {
    return org_example_app_data_model_Movie$stable;
  }
  var org_example_app_data_remote_MovieRepositoryImpl$stable;
  function _get_api__e65b5j($this) {
    return $this.api_1;
  }
  function $fetchPopularMoviesCOROUTINE$(_this__u8e3s4, page, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this._this__u8e3s4__1 = _this__u8e3s4;
    this.page_1 = page;
  }
  protoOf($fetchPopularMoviesCOROUTINE$).doResume_5yljmg_k$ = function () {
    var suspendResult = this.get_result_iyg5d2_k$();
    $sm: do
      try {
        var tmp = this.get_state_iypx7s_k$();
        switch (tmp) {
          case 0:
            this.set_exceptionState_fex74n_k$(2);
            this.set_state_rjd8d0_k$(1);
            suspendResult = this._this__u8e3s4__1.api_1.getPopularMovies_miy3mj_k$(this.page_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            return ARGUMENT.get_results_jf06j1_k$();
          case 2:
            throw this.get_exception_x0n6w6_k$();
        }
      } catch ($p) {
        var e = $p;
        if (this.get_exceptionState_wflpxn_k$() === 2) {
          throw e;
        } else {
          this.set_state_rjd8d0_k$(this.get_exceptionState_wflpxn_k$());
          this.set_exception_px07aa_k$(e);
        }
      }
     while (true);
  };
  function $topRatedMoviesCOROUTINE$(_this__u8e3s4, page, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this._this__u8e3s4__1 = _this__u8e3s4;
    this.page_1 = page;
  }
  protoOf($topRatedMoviesCOROUTINE$).doResume_5yljmg_k$ = function () {
    var suspendResult = this.get_result_iyg5d2_k$();
    $sm: do
      try {
        var tmp = this.get_state_iypx7s_k$();
        switch (tmp) {
          case 0:
            this.set_exceptionState_fex74n_k$(2);
            this.set_state_rjd8d0_k$(1);
            suspendResult = this._this__u8e3s4__1.api_1.getTopRatedMovies_l7ujvd_k$(this.page_1, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            var ARGUMENT = suspendResult;
            return ARGUMENT.get_results_jf06j1_k$();
          case 2:
            throw this.get_exception_x0n6w6_k$();
        }
      } catch ($p) {
        var e = $p;
        if (this.get_exceptionState_wflpxn_k$() === 2) {
          throw e;
        } else {
          this.set_state_rjd8d0_k$(this.get_exceptionState_wflpxn_k$());
          this.set_exception_px07aa_k$(e);
        }
      }
     while (true);
  };
  function MovieRepositoryImpl(api) {
    this.api_1 = api;
  }
  protoOf(MovieRepositoryImpl).fetchPopularMovies_p22dpo_k$ = function (page, $completion) {
    var tmp = new $fetchPopularMoviesCOROUTINE$(this, page, $completion);
    tmp.set_result_xj64lm_k$(Unit_getInstance());
    tmp.set_exception_px07aa_k$(null);
    return tmp.doResume_5yljmg_k$();
  };
  protoOf(MovieRepositoryImpl).topRatedMovies_fbavzw_k$ = function (page, $completion) {
    var tmp = new $topRatedMoviesCOROUTINE$(this, page, $completion);
    tmp.set_result_xj64lm_k$(Unit_getInstance());
    tmp.set_exception_px07aa_k$(null);
    return tmp.doResume_5yljmg_k$();
  };
  function org_example_app_data_remote_MovieRepositoryImpl$stableprop_getter() {
    return org_example_app_data_remote_MovieRepositoryImpl$stable;
  }
  var org_example_app_data_remote_TmdbApiImpl$stable;
  function _get_client__j03y3k($this) {
    return $this.client_1;
  }
  function _get_apiKey__ojx8sm($this) {
    return $this.apiKey_1;
  }
  function _get_baseUrl__6ouw37($this) {
    return $this.baseUrl_1;
  }
  function TmdbApiImpl$getPopularMovies$lambda(this$0, $page) {
    return function ($this$url, it) {
      $this$url.get_parameters_cl4rkd_k$().append_rhug0a_k$('api_key', this$0.apiKey_1);
      $this$url.get_parameters_cl4rkd_k$().append_rhug0a_k$('language', 'en-US');
      $this$url.get_parameters_cl4rkd_k$().append_rhug0a_k$('page', $page.toString());
      return Unit_getInstance();
    };
  }
  function TmdbApiImpl$getTopRatedMovies$lambda(this$0, $page) {
    return function ($this$url, it) {
      $this$url.get_parameters_cl4rkd_k$().append_rhug0a_k$('api_key', this$0.apiKey_1);
      $this$url.get_parameters_cl4rkd_k$().append_rhug0a_k$('language', 'en-US');
      $this$url.get_parameters_cl4rkd_k$().append_rhug0a_k$('page', $page.toString());
      return Unit_getInstance();
    };
  }
  function $getPopularMoviesCOROUTINE$(_this__u8e3s4, page, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this._this__u8e3s4__1 = _this__u8e3s4;
    this.page_1 = page;
  }
  protoOf($getPopularMoviesCOROUTINE$).doResume_5yljmg_k$ = function () {
    var suspendResult = this.get_result_iyg5d2_k$();
    $sm: do
      try {
        var tmp = this.get_state_iypx7s_k$();
        switch (tmp) {
          case 0:
            this.set_exceptionState_fex74n_k$(3);
            var tmp_0 = this;
            tmp_0.tmp00__1 = this._this__u8e3s4__1.client_1;
            var tmp_1 = this;
            tmp_1.tmp21__1 = this._this__u8e3s4__1.baseUrl_1 + '/movie/popular';
            this.this2__1 = this.tmp00__1;
            this.urlString3__1 = this.tmp21__1;
            var tmp_2 = this;
            tmp_2.tmp04__1 = this.this2__1;
            this.this5__1 = this.tmp04__1;
            var tmp_3 = this;
            tmp_3.tmp06__1 = this.this5__1;
            var tmp_4 = this;
            var this_0 = new HttpRequestBuilder();
            url(this_0, this.urlString3__1);
            this_0.url_gkqa8r_k$(TmdbApiImpl$getPopularMovies$lambda(this._this__u8e3s4__1, this.page_1));
            tmp_4.tmp27__1 = this_0;
            this.this8__1 = this.tmp06__1;
            this.builder9__1 = this.tmp27__1;
            this.builder9__1.set_method_hoo95u_k$(Companion_getInstance_18().get_Get_18jsxf_k$());
            var tmp_5 = this;
            tmp_5.tmp010__1 = this.this8__1;
            var tmp_6 = this;
            tmp_6.tmp211__1 = this.builder9__1;
            this.this12__1 = this.tmp010__1;
            this.builder13__1 = this.tmp211__1;
            this.set_state_rjd8d0_k$(1);
            suspendResult = (new HttpStatement(this.builder13__1, this.this12__1)).execute_rsj18j_k$(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.tmp014__1 = suspendResult;
            this.this15__1 = this.tmp014__1;
            this.set_state_rjd8d0_k$(2);
            var tmp_7 = this.this15__1.get_call_wojxrb_k$();
            var tmp_8 = JsType_getInstance();
            var tmp_9 = getKClass(MovieResponse);
            var tmp_10;
            try {
              tmp_10 = createKType(getKClass(MovieResponse), arrayOf([]), false);
            } catch ($p) {
              var tmp_11;
              if ($p instanceof Error) {
                var cause = $p;
                tmp_11 = null;
              } else {
                throw $p;
              }
              tmp_10 = tmp_11;
            }

            suspendResult = tmp_7.bodyNullable_wn8z59_k$(typeInfoImpl(tmp_8, tmp_9, tmp_10), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return suspendResult instanceof MovieResponse ? suspendResult : THROW_CCE();
          case 3:
            throw this.get_exception_x0n6w6_k$();
        }
      } catch ($p) {
        var e = $p;
        if (this.get_exceptionState_wflpxn_k$() === 3) {
          throw e;
        } else {
          this.set_state_rjd8d0_k$(this.get_exceptionState_wflpxn_k$());
          this.set_exception_px07aa_k$(e);
        }
      }
     while (true);
  };
  function $getTopRatedMoviesCOROUTINE$(_this__u8e3s4, page, resultContinuation) {
    CoroutineImpl.call(this, resultContinuation);
    this._this__u8e3s4__1 = _this__u8e3s4;
    this.page_1 = page;
  }
  protoOf($getTopRatedMoviesCOROUTINE$).doResume_5yljmg_k$ = function () {
    var suspendResult = this.get_result_iyg5d2_k$();
    $sm: do
      try {
        var tmp = this.get_state_iypx7s_k$();
        switch (tmp) {
          case 0:
            this.set_exceptionState_fex74n_k$(3);
            var tmp_0 = this;
            tmp_0.tmp00__1 = this._this__u8e3s4__1.client_1;
            var tmp_1 = this;
            tmp_1.tmp21__1 = this._this__u8e3s4__1.baseUrl_1 + '/movie/top_rated';
            this.this2__1 = this.tmp00__1;
            this.urlString3__1 = this.tmp21__1;
            var tmp_2 = this;
            tmp_2.tmp04__1 = this.this2__1;
            this.this5__1 = this.tmp04__1;
            var tmp_3 = this;
            tmp_3.tmp06__1 = this.this5__1;
            var tmp_4 = this;
            var this_0 = new HttpRequestBuilder();
            url(this_0, this.urlString3__1);
            this_0.url_gkqa8r_k$(TmdbApiImpl$getTopRatedMovies$lambda(this._this__u8e3s4__1, this.page_1));
            tmp_4.tmp27__1 = this_0;
            this.this8__1 = this.tmp06__1;
            this.builder9__1 = this.tmp27__1;
            this.builder9__1.set_method_hoo95u_k$(Companion_getInstance_18().get_Get_18jsxf_k$());
            var tmp_5 = this;
            tmp_5.tmp010__1 = this.this8__1;
            var tmp_6 = this;
            tmp_6.tmp211__1 = this.builder9__1;
            this.this12__1 = this.tmp010__1;
            this.builder13__1 = this.tmp211__1;
            this.set_state_rjd8d0_k$(1);
            suspendResult = (new HttpStatement(this.builder13__1, this.this12__1)).execute_rsj18j_k$(this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.tmp014__1 = suspendResult;
            this.this15__1 = this.tmp014__1;
            this.set_state_rjd8d0_k$(2);
            var tmp_7 = this.this15__1.get_call_wojxrb_k$();
            var tmp_8 = JsType_getInstance();
            var tmp_9 = getKClass(MovieResponse);
            var tmp_10;
            try {
              tmp_10 = createKType(getKClass(MovieResponse), arrayOf([]), false);
            } catch ($p) {
              var tmp_11;
              if ($p instanceof Error) {
                var cause = $p;
                tmp_11 = null;
              } else {
                throw $p;
              }
              tmp_10 = tmp_11;
            }

            suspendResult = tmp_7.bodyNullable_wn8z59_k$(typeInfoImpl(tmp_8, tmp_9, tmp_10), this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            return suspendResult instanceof MovieResponse ? suspendResult : THROW_CCE();
          case 3:
            throw this.get_exception_x0n6w6_k$();
        }
      } catch ($p) {
        var e = $p;
        if (this.get_exceptionState_wflpxn_k$() === 3) {
          throw e;
        } else {
          this.set_state_rjd8d0_k$(this.get_exceptionState_wflpxn_k$());
          this.set_exception_px07aa_k$(e);
        }
      }
     while (true);
  };
  function TmdbApiImpl(client, apiKey) {
    this.client_1 = client;
    this.apiKey_1 = apiKey;
    this.baseUrl_1 = 'https://api.themoviedb.org/3';
  }
  protoOf(TmdbApiImpl).getPopularMovies_miy3mj_k$ = function (page, $completion) {
    var tmp = new $getPopularMoviesCOROUTINE$(this, page, $completion);
    tmp.set_result_xj64lm_k$(Unit_getInstance());
    tmp.set_exception_px07aa_k$(null);
    return tmp.doResume_5yljmg_k$();
  };
  protoOf(TmdbApiImpl).getTopRatedMovies_l7ujvd_k$ = function (page, $completion) {
    var tmp = new $getTopRatedMoviesCOROUTINE$(this, page, $completion);
    tmp.set_result_xj64lm_k$(Unit_getInstance());
    tmp.set_exception_px07aa_k$(null);
    return tmp.doResume_5yljmg_k$();
  };
  function org_example_app_data_remote_TmdbApiImpl$stableprop_getter() {
    return org_example_app_data_remote_TmdbApiImpl$stable;
  }
  function MovieRepository() {
  }
  function TmdbApi() {
  }
  function get_moviesModule() {
    _init_properties_MoviesModule_kt__hq3smn();
    return moviesModule;
  }
  var moviesModule;
  function moviesModule$lambda($this$module) {
    _init_properties_MoviesModule_kt__hq3smn();
    // Inline function 'org.koin.core.module.Module.single' call
    // Inline function 'org.koin.core.module._singleInstanceFactory' call
    var definition = moviesModule$lambda$lambda;
    var scopeQualifier = Companion_getInstance_19().get_rootScopeQualifier_ohxkho_k$();
    // Inline function 'org.koin.core.definition._createDefinition' call
    var kind = Kind_Singleton_getInstance();
    var secondaryTypes = emptyList();
    var def = new BeanDefinition(scopeQualifier, getKClass(HttpClient), null, definition, kind, secondaryTypes);
    var factory = new SingleInstanceFactory(def);
    $this$module.indexPrimaryType_bfm8x4_k$(factory);
    if (false || $this$module.get__createdAtStart_5di9ug_k$()) {
      $this$module.prepareForCreationAtStart_txiz47_k$(factory);
    }
    new KoinDefinition($this$module, factory);
    // Inline function 'org.koin.core.module.Module.single' call
    // Inline function 'org.koin.core.module._singleInstanceFactory' call
    var definition_0 = moviesModule$lambda$lambda_0;
    var scopeQualifier_0 = Companion_getInstance_19().get_rootScopeQualifier_ohxkho_k$();
    // Inline function 'org.koin.core.definition._createDefinition' call
    var kind_0 = Kind_Singleton_getInstance();
    var secondaryTypes_0 = emptyList();
    var def_0 = new BeanDefinition(scopeQualifier_0, getKClass(TmdbApi), null, definition_0, kind_0, secondaryTypes_0);
    var factory_0 = new SingleInstanceFactory(def_0);
    $this$module.indexPrimaryType_bfm8x4_k$(factory_0);
    if (false || $this$module.get__createdAtStart_5di9ug_k$()) {
      $this$module.prepareForCreationAtStart_txiz47_k$(factory_0);
    }
    new KoinDefinition($this$module, factory_0);
    // Inline function 'org.koin.core.module.Module.single' call
    // Inline function 'org.koin.core.module._singleInstanceFactory' call
    var definition_1 = moviesModule$lambda$lambda_1;
    var scopeQualifier_1 = Companion_getInstance_19().get_rootScopeQualifier_ohxkho_k$();
    // Inline function 'org.koin.core.definition._createDefinition' call
    var kind_1 = Kind_Singleton_getInstance();
    var secondaryTypes_1 = emptyList();
    var def_1 = new BeanDefinition(scopeQualifier_1, getKClass(MovieRepository), null, definition_1, kind_1, secondaryTypes_1);
    var factory_1 = new SingleInstanceFactory(def_1);
    $this$module.indexPrimaryType_bfm8x4_k$(factory_1);
    if (false || $this$module.get__createdAtStart_5di9ug_k$()) {
      $this$module.prepareForCreationAtStart_txiz47_k$(factory_1);
    }
    new KoinDefinition($this$module, factory_1);
    return Unit_getInstance();
  }
  function moviesModule$lambda$lambda($this$single, it) {
    _init_properties_MoviesModule_kt__hq3smn();
    var tmp = Js_getInstance();
    return HttpClient_0(tmp, moviesModule$lambda$lambda$lambda);
  }
  function moviesModule$lambda$lambda$lambda($this$HttpClient) {
    _init_properties_MoviesModule_kt__hq3smn();
    var tmp = Plugin_getInstance();
    $this$HttpClient.install_6m4asv_k$(tmp, moviesModule$lambda$lambda$lambda$lambda);
    return Unit_getInstance();
  }
  function moviesModule$lambda$lambda$lambda$lambda($this$install) {
    _init_properties_MoviesModule_kt__hq3smn();
    json($this$install, Json(VOID, moviesModule$lambda$lambda$lambda$lambda$lambda));
    return Unit_getInstance();
  }
  function moviesModule$lambda$lambda$lambda$lambda$lambda($this$Json) {
    _init_properties_MoviesModule_kt__hq3smn();
    $this$Json.set_ignoreUnknownKeys_pzvtne_k$(true);
    $this$Json.set_isLenient_kuajk5_k$(true);
    return Unit_getInstance();
  }
  function moviesModule$lambda$lambda_0($this$single, it) {
    _init_properties_MoviesModule_kt__hq3smn();
    // Inline function 'org.koin.core.scope.Scope.get' call
    var tmp$ret$0 = $this$single.get_80ko8d_k$(getKClass(HttpClient), null, null);
    return new TmdbApiImpl(tmp$ret$0, '');
  }
  function moviesModule$lambda$lambda_1($this$single, it) {
    _init_properties_MoviesModule_kt__hq3smn();
    // Inline function 'org.koin.core.scope.Scope.get' call
    var tmp$ret$0 = $this$single.get_80ko8d_k$(getKClass(TmdbApi), null, null);
    return new MovieRepositoryImpl(tmp$ret$0);
  }
  var properties_initialized_MoviesModule_kt_vojh3j;
  function _init_properties_MoviesModule_kt__hq3smn() {
    if (!properties_initialized_MoviesModule_kt_vojh3j) {
      properties_initialized_MoviesModule_kt_vojh3j = true;
      moviesModule = module_0(VOID, moviesModule$lambda);
    }
  }
  function get_HeroContainerStyle() {
    _init_properties_Index_kt__ifxcv4();
    return HeroContainerStyle;
  }
  var HeroContainerStyle;
  function get_HomeGridStyle() {
    _init_properties_Index_kt__ifxcv4();
    return HomeGridStyle;
  }
  var HomeGridStyle;
  function get_GridCellColorVar() {
    _init_properties_Index_kt__ifxcv4();
    var tmp = KProperty0;
    return GridCellColorVar$delegate.getValue_fbnwi2_k$(null, getPropertyCallableRef('GridCellColorVar', 0, tmp, _get_GridCellColorVar_$ref_qi4r2q(), null));
  }
  var GridCellColorVar$delegate;
  function get_HomeGridCellStyle() {
    _init_properties_Index_kt__ifxcv4();
    return HomeGridCellStyle;
  }
  var HomeGridCellStyle;
  function GridCell(color, row, column, width, height, $composer, $changed, $default) {
    _init_properties_Index_kt__ifxcv4();
    var width_0 = {_v: width};
    var height_0 = {_v: height};
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(1424944304);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(color) ? 4 : 2);
    if (($changed & 48) === 0)
      $dirty = $dirty | ($composer_0.changed_kpusro_k$(row) ? 32 : 16);
    if (($changed & 384) === 0)
      $dirty = $dirty | ($composer_0.changed_kpusro_k$(column) ? 256 : 128);
    if (!(($default & 8) === 0))
      $dirty = $dirty | 3072;
    else if (($changed & 3072) === 0)
      $dirty = $dirty | ($composer_0.changed_ga7h3f_k$(width_0._v) ? 2048 : 1024);
    if (!(($default & 16) === 0))
      $dirty = $dirty | 24576;
    else if (($changed & 24576) === 0)
      $dirty = $dirty | ($composer_0.changed_ga7h3f_k$(height_0._v) ? 16384 : 8192);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 9363) === 9362), $dirty & 1)) {
      if (!(($default & 8) === 0)) {
        width_0._v = null;
      }
      if (!(($default & 16) === 0)) {
        height_0._v = null;
      }
      var tmp = toAttrs_0(gridItem(setVariable(toModifier(get_HomeGridCellStyle(), $composer_0, com_varabyte_kobweb_silk_style_CssStyle$stableprop_getter()), get_GridCellColorVar(), color), row, column, width_0._v, height_0._v));
      Div(tmp, null, $composer_0, 0, 2);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(GridCell$lambda(color, row, column, width_0, height_0, $changed, $default));
    }
  }
  function initHomePage(ctx) {
    _init_properties_Index_kt__ifxcv4();
    var tmp0 = ctx.get_data_wokkxf_k$();
    // Inline function 'com.varabyte.kobweb.core.data.add' call
    var value = new PageLayoutData('Home');
    tmp0.set_wb2scb_k$(getKClass(PageLayoutData), value);
  }
  function HomePage($composer, $changed) {
    _init_properties_Index_kt__ifxcv4();
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-986398271);
    if ($composer_0.shouldExecute_4fplh_k$(!($changed === 0), $changed & 1)) {
      var repo = AppServices_getInstance().get_myService_e2u4sg_k$();
      // Inline function 'androidx.compose.runtime.cache' call
      var this_0 = $composer_0;
      // Inline function 'kotlin.let' call
      var it = this_0.rememberedValue_4dg93v_k$();
      var tmp;
      if (false || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = mutableStateOf(emptyList());
        this_0.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var popularMovies$delegate = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      // Inline function 'androidx.compose.runtime.cache' call
      var this_1 = $composer_0;
      // Inline function 'kotlin.let' call
      var it_0 = this_1.rememberedValue_4dg93v_k$();
      var tmp_1;
      if (false || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_0 = mutableStateOf(emptyList());
        this_1.updateRememberedValue_l1wh71_k$(value_0);
        tmp_1 = value_0;
      } else {
        tmp_1 = it_0;
      }
      var tmp_2 = tmp_1;
      var topRatedMovies$delegate = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
      // Inline function 'androidx.compose.runtime.rememberCoroutineScope' call
      var getContext = null;
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 773894976, 'CC(rememberCoroutineScope)558@25470L68:Effects.kt#9igjgp');
      if (!((1 & 1) === 0)) {
        getContext = HomePage$lambda_3;
      }
      var composer = $composer_1;
      sourceInformationMarkerStart($composer_1, -954203484, 'CC(remember):Effects.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      // Inline function 'kotlin.let' call
      var it_1 = $composer_1.rememberedValue_4dg93v_k$();
      var tmp_3;
      if (false || it_1 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_1 = createCompositionCoroutineScope(getContext(), composer);
        $composer_1.updateRememberedValue_l1wh71_k$(value_1);
        tmp_3 = value_1;
      } else {
        tmp_3 = it_1;
      }
      var tmp_4 = tmp_3;
      var tmp1_group = (tmp_4 == null ? true : !(tmp_4 == null)) ? tmp_4 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      sourceInformationMarkerEnd($composer_1);
      var scope = tmp1_group;
      var tmp0 = $composer_0;
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = !!($composer_0.changedInstance_s1wkiy_k$(scope) | $composer_0.changedInstance_s1wkiy_k$(repo));
      // Inline function 'kotlin.let' call
      var it_2 = tmp0.rememberedValue_4dg93v_k$();
      var tmp_5;
      if (invalid || it_2 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_2 = HomePage$slambda_0(scope, repo, popularMovies$delegate, topRatedMovies$delegate, null);
        tmp0.updateRememberedValue_l1wh71_k$(value_2);
        tmp_5 = value_2;
      } else {
        tmp_5 = it_2;
      }
      var tmp_6 = tmp_5;
      var tmp$ret$16 = (tmp_6 == null ? true : !(tmp_6 == null)) ? tmp_6 : THROW_CCE();
      LaunchedEffect(Unit_getInstance(), tmp$ret$16, $composer_0, 6);
      var tmp_7 = fillMaxSize(Companion_getInstance_3());
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(-967130134, true, HomePage$lambda_4(popularMovies$delegate, topRatedMovies$delegate), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_2 = $composer_0;
      sourceInformationMarkerStart($composer_2, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid_0 = $composer_2.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it_3 = $composer_2.rememberedValue_4dg93v_k$();
      var tmp_8;
      if (invalid_0 || it_3 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value_3 = ComposableLambda$invoke$ref_101(dispatchReceiver);
        $composer_2.updateRememberedValue_l1wh71_k$(value_3);
        tmp_8 = value_3;
      } else {
        tmp_8 = it_3;
      }
      var tmp_9 = tmp_8;
      var tmp0_0 = (tmp_9 == null ? true : !(tmp_9 == null)) ? tmp_9 : THROW_CCE();
      sourceInformationMarkerEnd($composer_2);
      Column(tmp_7, null, null, null, tmp0_0, $composer_0, 24576, 14);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(HomePage$lambda_5($changed));
    }
  }
  function HomePage$lambda($popularMovies$delegate) {
    _init_properties_Index_kt__ifxcv4();
    // Inline function 'androidx.compose.runtime.getValue' call
    getLocalDelegateReference('popularMovies', KMutableProperty0, true);
    return $popularMovies$delegate.get_value_j01efc_k$();
  }
  function HomePage$lambda_0($popularMovies$delegate, _set____db54di) {
    _init_properties_Index_kt__ifxcv4();
    // Inline function 'androidx.compose.runtime.setValue' call
    getLocalDelegateReference('popularMovies', KMutableProperty0, true);
    $popularMovies$delegate.set_value_v1vabv_k$(_set____db54di);
    return Unit_getInstance();
  }
  function HomePage$lambda_1($topRatedMovies$delegate) {
    _init_properties_Index_kt__ifxcv4();
    // Inline function 'androidx.compose.runtime.getValue' call
    getLocalDelegateReference('topRatedMovies', KMutableProperty0, true);
    return $topRatedMovies$delegate.get_value_j01efc_k$();
  }
  function HomePage$lambda_2($topRatedMovies$delegate, _set____db54di) {
    _init_properties_Index_kt__ifxcv4();
    // Inline function 'androidx.compose.runtime.setValue' call
    getLocalDelegateReference('topRatedMovies', KMutableProperty0, true);
    $topRatedMovies$delegate.set_value_v1vabv_k$(_set____db54di);
    return Unit_getInstance();
  }
  function HeroContainerStyle$lambda($this$CssStyle) {
    _init_properties_Index_kt__ifxcv4();
    $this$CssStyle.base_y8uu8g_k$(HeroContainerStyle$lambda$lambda);
    var tmp = Breakpoint_MD_getInstance();
    $this$CssStyle.invoke_xzuw0j_k$(tmp, HeroContainerStyle$lambda$lambda_0);
    return Unit_getInstance();
  }
  function HeroContainerStyle$lambda$lambda() {
    _init_properties_Index_kt__ifxcv4();
    return gap(fillMaxWidth(Companion_getInstance_3()), get_cssRem(2));
  }
  function HeroContainerStyle$lambda$lambda_0() {
    _init_properties_Index_kt__ifxcv4();
    var tmp = Companion_getInstance_3();
    return margin_1(tmp, HeroContainerStyle$lambda$lambda$lambda);
  }
  function HeroContainerStyle$lambda$lambda$lambda($this$margin) {
    _init_properties_Index_kt__ifxcv4();
    $this$margin.top_1wurxj_k$(get_vh(20));
    return Unit_getInstance();
  }
  function HomeGridStyle$lambda($this$base) {
    _init_properties_Index_kt__ifxcv4();
    return height(width(gap(Companion_getInstance_3(), get_cssRem(0.5)), get_cssRem(70)), get_cssRem(18));
  }
  function _get_GridCellColorVar_$ref_qi4r2q() {
    return function () {
      return get_GridCellColorVar();
    };
  }
  function HomeGridCellStyle$lambda($this$base) {
    _init_properties_Index_kt__ifxcv4();
    return borderRadius(boxShadow(backgroundColor(Companion_getInstance_3(), get_GridCellColorVar().value$default_36t2hw_k$()), VOID, VOID, get_cssRem(0.6), VOID, get_GridCellColorVar().value$default_36t2hw_k$()), get_cssRem(1));
  }
  function GridCell$lambda($color, $row, $column, $width, $height, $$changed, $$default) {
    return function ($composer, $force) {
      GridCell($color, $row, $column, $width._v, $height._v, $composer, updateChangedFlags($$changed | 1), $$default);
      return Unit_getInstance();
    };
  }
  function HomePage$lambda_3() {
    _init_properties_Index_kt__ifxcv4();
    return EmptyCoroutineContext_getInstance();
  }
  function HomePage$slambda$slambda($repo, $popularMovies$delegate, $topRatedMovies$delegate, resultContinuation) {
    this.$repo_1 = $repo;
    this.$popularMovies$delegate_1 = $popularMovies$delegate;
    this.$topRatedMovies$delegate_1 = $topRatedMovies$delegate;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HomePage$slambda$slambda).invoke_d9fzmj_k$ = function ($this$launch, $completion) {
    var tmp = this.create_rcuf4x_k$($this$launch, $completion);
    tmp.set_result_xj64lm_k$(Unit_getInstance());
    tmp.set_exception_px07aa_k$(null);
    return tmp.doResume_5yljmg_k$();
  };
  protoOf(HomePage$slambda$slambda).invoke_qns8j1_k$ = function (p1, $completion) {
    return this.invoke_d9fzmj_k$((!(p1 == null) ? isInterface(p1, CoroutineScope) : false) ? p1 : THROW_CCE(), $completion);
  };
  protoOf(HomePage$slambda$slambda).doResume_5yljmg_k$ = function () {
    var suspendResult = this.get_result_iyg5d2_k$();
    $sm: do
      try {
        var tmp = this.get_state_iypx7s_k$();
        switch (tmp) {
          case 0:
            this.set_exceptionState_fex74n_k$(3);
            this.set_state_rjd8d0_k$(1);
            suspendResult = this.$repo_1.fetchPopularMovies$default_z3h0u3_k$(VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 1:
            this.ARGUMENT0__1 = suspendResult;
            HomePage$lambda_0(this.$popularMovies$delegate_1, this.ARGUMENT0__1);
            this.set_state_rjd8d0_k$(2);
            suspendResult = this.$repo_1.topRatedMovies$default_nm6fx1_k$(VOID, this);
            if (suspendResult === get_COROUTINE_SUSPENDED()) {
              return suspendResult;
            }

            continue $sm;
          case 2:
            var ARGUMENT = suspendResult;
            HomePage$lambda_2(this.$topRatedMovies$delegate_1, ARGUMENT);
            return Unit_getInstance();
          case 3:
            throw this.get_exception_x0n6w6_k$();
        }
      } catch ($p) {
        var e = $p;
        if (this.get_exceptionState_wflpxn_k$() === 3) {
          throw e;
        } else {
          this.set_state_rjd8d0_k$(this.get_exceptionState_wflpxn_k$());
          this.set_exception_px07aa_k$(e);
        }
      }
     while (true);
  };
  protoOf(HomePage$slambda$slambda).create_rcuf4x_k$ = function ($this$launch, completion) {
    var i = new HomePage$slambda$slambda(this.$repo_1, this.$popularMovies$delegate_1, this.$topRatedMovies$delegate_1, completion);
    i.$this$launch_1 = $this$launch;
    return i;
  };
  protoOf(HomePage$slambda$slambda).create_wyq9v6_k$ = function (value, completion) {
    return this.create_rcuf4x_k$((!(value == null) ? isInterface(value, CoroutineScope) : false) ? value : THROW_CCE(), completion);
  };
  function HomePage$slambda$slambda_0($repo, $popularMovies$delegate, $topRatedMovies$delegate, resultContinuation) {
    var i = new HomePage$slambda$slambda($repo, $popularMovies$delegate, $topRatedMovies$delegate, resultContinuation);
    var l = function ($this$launch, $completion) {
      return i.invoke_d9fzmj_k$($this$launch, $completion);
    };
    l.$arity = 1;
    return l;
  }
  function HomePage$slambda($scope, $repo, $popularMovies$delegate, $topRatedMovies$delegate, resultContinuation) {
    this.$scope_1 = $scope;
    this.$repo_1 = $repo;
    this.$popularMovies$delegate_1 = $popularMovies$delegate;
    this.$topRatedMovies$delegate_1 = $topRatedMovies$delegate;
    CoroutineImpl.call(this, resultContinuation);
  }
  protoOf(HomePage$slambda).invoke_d9fzmj_k$ = function ($this$LaunchedEffect, $completion) {
    var tmp = this.create_rcuf4x_k$($this$LaunchedEffect, $completion);
    tmp.set_result_xj64lm_k$(Unit_getInstance());
    tmp.set_exception_px07aa_k$(null);
    return tmp.doResume_5yljmg_k$();
  };
  protoOf(HomePage$slambda).invoke_qns8j1_k$ = function (p1, $completion) {
    return this.invoke_d9fzmj_k$((!(p1 == null) ? isInterface(p1, CoroutineScope) : false) ? p1 : THROW_CCE(), $completion);
  };
  protoOf(HomePage$slambda).doResume_5yljmg_k$ = function () {
    var suspendResult = this.get_result_iyg5d2_k$();
    $sm: do
      try {
        var tmp = this.get_state_iypx7s_k$();
        if (tmp === 0) {
          this.set_exceptionState_fex74n_k$(1);
          launch(this.$scope_1, VOID, VOID, HomePage$slambda$slambda_0(this.$repo_1, this.$popularMovies$delegate_1, this.$topRatedMovies$delegate_1, null));
          return Unit_getInstance();
        } else if (tmp === 1) {
          throw this.get_exception_x0n6w6_k$();
        }
      } catch ($p) {
        var e = $p;
        throw e;
      }
     while (true);
  };
  protoOf(HomePage$slambda).create_rcuf4x_k$ = function ($this$LaunchedEffect, completion) {
    var i = new HomePage$slambda(this.$scope_1, this.$repo_1, this.$popularMovies$delegate_1, this.$topRatedMovies$delegate_1, completion);
    i.$this$LaunchedEffect_1 = $this$LaunchedEffect;
    return i;
  };
  protoOf(HomePage$slambda).create_wyq9v6_k$ = function (value, completion) {
    return this.create_rcuf4x_k$((!(value == null) ? isInterface(value, CoroutineScope) : false) ? value : THROW_CCE(), completion);
  };
  function HomePage$slambda_0($scope, $repo, $popularMovies$delegate, $topRatedMovies$delegate, resultContinuation) {
    var i = new HomePage$slambda($scope, $repo, $popularMovies$delegate, $topRatedMovies$delegate, resultContinuation);
    var l = function ($this$LaunchedEffect, $completion) {
      return i.invoke_d9fzmj_k$($this$LaunchedEffect, $completion);
    };
    l.$arity = 1;
    return l;
  }
  function HomePage$lambda_4($popularMovies$delegate, $topRatedMovies$delegate) {
    return function ($this$Column, $composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
        var tmp0_safe_receiver = firstOrNull(HomePage$lambda($popularMovies$delegate));
        if (tmp0_safe_receiver == null) {
          $composer_0.startReplaceGroup_5hh8aj_k$(-1133161055);
          $composer_0.endReplaceGroup_ek144q_k$();
        } else {
          $composer_0.startReplaceGroup_5hh8aj_k$(-1133161054);
          // Inline function 'kotlin.let' call
          HeroBanner(tmp0_safe_receiver, $composer_0, 0);
          $composer_0.endReplaceGroup_ek144q_k$();
        }
        MovieRow('Popular Movies', HomePage$lambda($popularMovies$delegate), $composer_0, 6);
        MovieRow('Top Rated', HomePage$lambda_1($topRatedMovies$delegate), $composer_0, 6);
        tmp = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_101(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function HomePage$lambda_5($$changed) {
    return function ($composer, $force) {
      HomePage($composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  var properties_initialized_Index_kt_nnboou;
  function _init_properties_Index_kt__ifxcv4() {
    if (!properties_initialized_Index_kt_nnboou) {
      properties_initialized_Index_kt_nnboou = true;
      HeroContainerStyle = CssStyle(VOID, HeroContainerStyle$lambda);
      var tmp = Companion_getInstance_6();
      HomeGridStyle = base(tmp, VOID, HomeGridStyle$lambda);
      GridCellColorVar$delegate = StyleVariable();
      var tmp_0 = Companion_getInstance_6();
      HomeGridCellStyle = base(tmp_0, VOID, HomeGridCellStyle$lambda);
    }
  }
  function MovieCard(movie, $composer, $changed) {
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-229731771);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changed_ga7h3f_k$(movie) ? 4 : 2);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 3) === 2), $dirty & 1)) {
      var tmp = padding(height(width(Companion_getInstance_3(), get_px(150)), get_px(225)), get_px(4));
      // Inline function 'org.jetbrains.compose.web.css.Color.gray' call
      Color_getInstance();
      var tmp$ret$0 = Color('gray');
      var tmp_0 = backgroundColor(tmp, tmp$ret$0);
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(-1079689857, true, MovieCard$lambda(movie), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it = $composer_1.rememberedValue_4dg93v_k$();
      var tmp_1;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ComposableLambda$invoke$ref_102(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value);
        tmp_1 = value;
      } else {
        tmp_1 = it;
      }
      var tmp_2 = tmp_1;
      var tmp0 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      Box(tmp_0, null, null, tmp0, $composer_0, 3072, 6);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(MovieCard$lambda_0(movie, $changed));
    }
  }
  function MovieRow(title, movies, $composer, $changed) {
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-779357546);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changed_ga7h3f_k$(title) ? 4 : 2);
    if (($changed & 48) === 0)
      $dirty = $dirty | ($composer_0.changedInstance_s1wkiy_k$(movies) ? 32 : 16);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 19) === 18), $dirty & 1)) {
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(-474072755, true, MovieRow$lambda(title, movies), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it = $composer_1.rememberedValue_4dg93v_k$();
      var tmp;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ComposableLambda$invoke$ref_105(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value);
        tmp = value;
      } else {
        tmp = it;
      }
      var tmp_0 = tmp;
      var tmp0 = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      Column(null, null, null, null, tmp0, $composer_0, 24576, 15);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(MovieRow$lambda_0(title, movies, $changed));
    }
  }
  function HeroBanner(movie, $composer, $changed) {
    var $composer_0 = $composer;
    $composer_0 = $composer_0.startRestartGroup_lebv1i_k$(-1019994493);
    var $dirty = $changed;
    if (($changed & 6) === 0)
      $dirty = $dirty | ($composer_0.changed_ga7h3f_k$(movie) ? 4 : 2);
    if ($composer_0.shouldExecute_4fplh_k$(!(($dirty & 3) === 2), $dirty & 1)) {
      var tmp = height(fillMaxWidth(Companion_getInstance_3()), get_px(400));
      // Inline function 'org.jetbrains.compose.web.css.Color.black' call
      Color_getInstance();
      var tmp$ret$0 = Color('black');
      var tmp_0 = backgroundColor(tmp, tmp$ret$0);
      // Inline function 'kotlin.run' call
      var dispatchReceiver = rememberComposableLambda(-1598891383, true, HeroBanner$lambda(movie), $composer_0, 54);
      // Inline function 'androidx.compose.runtime.remember' call
      var $composer_1 = $composer_0;
      sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
      // Inline function 'androidx.compose.runtime.cache' call
      var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
      // Inline function 'kotlin.let' call
      var it = $composer_1.rememberedValue_4dg93v_k$();
      var tmp_1;
      if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
        var value = ComposableLambda$invoke$ref_106(dispatchReceiver);
        $composer_1.updateRememberedValue_l1wh71_k$(value);
        tmp_1 = value;
      } else {
        tmp_1 = it;
      }
      var tmp_2 = tmp_1;
      var tmp0 = (tmp_2 == null ? true : !(tmp_2 == null)) ? tmp_2 : THROW_CCE();
      sourceInformationMarkerEnd($composer_1);
      Box(tmp_0, null, null, tmp0, $composer_0, 3072, 6);
    } else {
      $composer_0.skipToGroupEnd_lh3zi2_k$();
    }
    var tmp0_safe_receiver = $composer_0.endRestartGroup_yxpjv9_k$();
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.updateScope_t8jcf_k$(HeroBanner$lambda_0(movie, $changed));
    }
  }
  function MovieCard$lambda($movie) {
    return function ($this$Box, $composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
        var tmp_0 = 'https://image.tmdb.org/t/p/w500' + $movie.get_posterPath_f2u6qj_k$();
        Img(tmp_0, null, toAttrs_0(fillMaxSize(Companion_getInstance_3())), $composer_0, 0, 2);
        tmp = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_102(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function MovieCard$lambda_0($movie, $$changed) {
    return function ($composer, $force) {
      MovieCard($movie, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function MovieRow$lambda$lambda($title) {
    return function ($this$H3, $composer, $changed) {
      var $composer_0 = $composer;
      Text($title, $composer_0, 0);
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_103(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function MovieRow$lambda$lambda_0($movies) {
    return function ($this$Row, $composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s = $movies.iterator_jk1svi_k$();
        while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
          var element = _iterator__ex2g4s.next_20eer_k$();
          MovieCard(element, $composer_0, 0);
        }
        tmp = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_104(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function MovieRow$lambda($title, $movies) {
    return function ($this$Column, $composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
        // Inline function 'kotlin.run' call
        var dispatchReceiver = rememberComposableLambda(-1553369556, true, MovieRow$lambda$lambda($title), $composer_0, 54);
        // Inline function 'androidx.compose.runtime.remember' call
        var $composer_1 = $composer_0;
        sourceInformationMarkerStart($composer_1, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
        // Inline function 'androidx.compose.runtime.cache' call
        var invalid = $composer_1.changed_ga7h3f_k$(dispatchReceiver);
        // Inline function 'kotlin.let' call
        var it = $composer_1.rememberedValue_4dg93v_k$();
        var tmp_0;
        if (invalid || it === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value = ComposableLambda$invoke$ref_103(dispatchReceiver);
          $composer_1.updateRememberedValue_l1wh71_k$(value);
          tmp_0 = value;
        } else {
          tmp_0 = it;
        }
        var tmp_1 = tmp_0;
        var tmp0 = (tmp_1 == null ? true : !(tmp_1 == null)) ? tmp_1 : THROW_CCE();
        sourceInformationMarkerEnd($composer_1);
        H3(null, tmp0, $composer_0, 48, 1);
        var tmp_2 = height(gap(overflow_0(Companion_getInstance_3(), Companion_getInstance_10().get_Scroll_48xiie_k$()), get_px(8)), get_px(225));
        // Inline function 'kotlin.run' call
        var dispatchReceiver_0 = rememberComposableLambda(-1229513584, true, MovieRow$lambda$lambda_0($movies), $composer_0, 54);
        // Inline function 'androidx.compose.runtime.remember' call
        var $composer_2 = $composer_0;
        sourceInformationMarkerStart($composer_2, 1157296644, 'CC(remember)P(1):Composables.kt#9igjgp');
        // Inline function 'androidx.compose.runtime.cache' call
        var invalid_0 = $composer_2.changed_ga7h3f_k$(dispatchReceiver_0);
        // Inline function 'kotlin.let' call
        var it_0 = $composer_2.rememberedValue_4dg93v_k$();
        var tmp_3;
        if (invalid_0 || it_0 === Companion_getInstance_0().get_Empty_i9b85g_k$()) {
          var value_0 = ComposableLambda$invoke$ref_104(dispatchReceiver_0);
          $composer_2.updateRememberedValue_l1wh71_k$(value_0);
          tmp_3 = value_0;
        } else {
          tmp_3 = it_0;
        }
        var tmp_4 = tmp_3;
        var tmp0_0 = (tmp_4 == null ? true : !(tmp_4 == null)) ? tmp_4 : THROW_CCE();
        sourceInformationMarkerEnd($composer_2);
        Row(tmp_2, null, null, null, tmp0_0, $composer_0, 24576, 14);
        tmp = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_105(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function MovieRow$lambda_0($title, $movies, $$changed) {
    return function ($composer, $force) {
      MovieRow($title, $movies, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  function HeroBanner$lambda($movie) {
    return function ($this$Box, $composer, $changed) {
      var $composer_0 = $composer;
      var tmp;
      if ($composer_0.shouldExecute_4fplh_k$(!(($changed & 17) === 16), $changed & 1)) {
        var tmp_0 = 'https://image.tmdb.org/t/p/original' + $movie.get_backdropPath_gktl3w_k$();
        Img(tmp_0, null, toAttrs_0(fillMaxSize(Companion_getInstance_3())), $composer_0, 0, 2);
        var tmp_1 = $movie.get_title_iz32un_k$();
        var tmp_2 = padding(Companion_getInstance_3(), get_px(16));
        SpanText(tmp_1, tmp_2, null, null, $composer_0, 0, 12);
        tmp = Unit_getInstance();
      } else {
        $composer_0.skipToGroupEnd_lh3zi2_k$();
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ComposableLambda$invoke$ref_106(p0) {
    return function (_this__u8e3s4, p0_0, p1) {
      return p0.invoke_c9vvnb_k$(_this__u8e3s4, p0_0, p1);
    };
  }
  function HeroBanner$lambda_0($movie, $$changed) {
    return function ($composer, $force) {
      HeroBanner($movie, $composer, updateChangedFlags($$changed | 1));
      return Unit_getInstance();
    };
  }
  //region block: post-declaration
  protoOf(AppServices).getKoin_18vqwx_k$ = getKoin;
  protoOf($serializer).typeParametersSerializers_fr94fx_k$ = typeParametersSerializers;
  protoOf($serializer_0).typeParametersSerializers_fr94fx_k$ = typeParametersSerializers;
  protoOf(MovieRepositoryImpl).fetchPopularMovies$default_z3h0u3_k$ = fetchPopularMovies$default;
  protoOf(MovieRepositoryImpl).topRatedMovies$default_nm6fx1_k$ = topRatedMovies$default;
  protoOf(TmdbApiImpl).getPopularMovies$default_u4bow3_k$ = getPopularMovies$default;
  protoOf(TmdbApiImpl).getTopRatedMovies$default_bke4w1_k$ = getTopRatedMovies$default;
  //endregion
  //region block: init
  COLOR_MODE_KEY = 'app:colorMode';
  org_example_app_AppServices$stable = 8;
  org_example_app_SitePalette_Brand$stable = 8;
  org_example_app_SitePalette$stable = 8;
  org_example_app_SitePalettes$stable = 8;
  org_example_app_data_model_MovieResponse_$serializer$stable = 8;
  org_example_app_data_model_MovieResponse$stable = 8;
  org_example_app_data_model_Movie_$serializer$stable = 8;
  org_example_app_data_model_Movie$stable = 0;
  org_example_app_data_remote_MovieRepositoryImpl$stable = 8;
  org_example_app_data_remote_TmdbApiImpl$stable = 8;
  //endregion
  mainWrapper();
  return _;
}));

//# sourceMappingURL=app.js.map
