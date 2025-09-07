(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports', './kotlin-kotlin-stdlib.js', './Stately-stately-concurrency.js', './Stately-stately-concurrent-collections.js'], factory);
  else if (typeof exports === 'object')
    factory(module.exports, require('./kotlin-kotlin-stdlib.js'), require('./Stately-stately-concurrency.js'), require('./Stately-stately-concurrent-collections.js'));
  else {
    if (typeof globalThis['kotlin-kotlin-stdlib'] === 'undefined') {
      throw new Error("Error loading module 'projects-core-koin-core'. Its dependency 'kotlin-kotlin-stdlib' was not found. Please, check whether 'kotlin-kotlin-stdlib' is loaded prior to 'projects-core-koin-core'.");
    }
    if (typeof globalThis['Stately-stately-concurrency'] === 'undefined') {
      throw new Error("Error loading module 'projects-core-koin-core'. Its dependency 'Stately-stately-concurrency' was not found. Please, check whether 'Stately-stately-concurrency' is loaded prior to 'projects-core-koin-core'.");
    }
    if (typeof globalThis['Stately-stately-concurrent-collections'] === 'undefined') {
      throw new Error("Error loading module 'projects-core-koin-core'. Its dependency 'Stately-stately-concurrent-collections' was not found. Please, check whether 'Stately-stately-concurrent-collections' is loaded prior to 'projects-core-koin-core'.");
    }
    globalThis['projects-core-koin-core'] = factory(typeof globalThis['projects-core-koin-core'] === 'undefined' ? {} : globalThis['projects-core-koin-core'], globalThis['kotlin-kotlin-stdlib'], globalThis['Stately-stately-concurrency'], globalThis['Stately-stately-concurrent-collections']);
  }
}(function (_, kotlin_kotlin, kotlin_co_touchlab_stately_concurrency, kotlin_co_touchlab_stately_concurrent_collections) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var protoOf = kotlin_kotlin.$_$.fe;
  var toString = kotlin_kotlin.$_$.je;
  var IllegalStateException_init_$Create$ = kotlin_kotlin.$_$.c2;
  var VOID = kotlin_kotlin.$_$.h;
  var Unit_getInstance = kotlin_kotlin.$_$.o5;
  var Monotonic_getInstance = kotlin_kotlin.$_$.f5;
  var ValueTimeMark__elapsedNow_impl_eonqvs = kotlin_kotlin.$_$.v2;
  var initMetadataForClass = kotlin_kotlin.$_$.bd;
  var initMetadataForCompanion = kotlin_kotlin.$_$.cd;
  var listOf = kotlin_kotlin.$_$.f9;
  var toList = kotlin_kotlin.$_$.va;
  var toMap = kotlin_kotlin.$_$.wa;
  var THROW_CCE = kotlin_kotlin.$_$.cj;
  var Annotation = kotlin_kotlin.$_$.ki;
  var initMetadataForInterface = kotlin_kotlin.$_$.ed;
  var getKClassFromExpression = kotlin_kotlin.$_$.d;
  var hashCode = kotlin_kotlin.$_$.ad;
  var emptyList = kotlin_kotlin.$_$.f8;
  var StringBuilder_init_$Create$ = kotlin_kotlin.$_$.j1;
  var _Char___init__impl__6a9atx = kotlin_kotlin.$_$.w2;
  var equals = kotlin_kotlin.$_$.tc;
  var joinTo = kotlin_kotlin.$_$.x8;
  var THROW_IAE = kotlin_kotlin.$_$.dj;
  var enumEntries = kotlin_kotlin.$_$.dc;
  var Enum = kotlin_kotlin.$_$.ri;
  var toString_0 = kotlin_kotlin.$_$.mk;
  var Exception = kotlin_kotlin.$_$.ti;
  var Exception_init_$Init$ = kotlin_kotlin.$_$.r1;
  var captureStack = kotlin_kotlin.$_$.jc;
  var Exception_init_$Init$_0 = kotlin_kotlin.$_$.s1;
  var HashMap_init_$Create$ = kotlin_kotlin.$_$.s;
  var KtMap = kotlin_kotlin.$_$.l6;
  var isInterface = kotlin_kotlin.$_$.pd;
  var LinkedHashSet_init_$Create$ = kotlin_kotlin.$_$.a1;
  var LinkedHashMap_init_$Create$ = kotlin_kotlin.$_$.y;
  var ArrayList_init_$Create$ = kotlin_kotlin.$_$.p;
  var addAll = kotlin_kotlin.$_$.z6;
  var listOf_0 = kotlin_kotlin.$_$.g9;
  var plus = kotlin_kotlin.$_$.s9;
  var getStringHashCode = kotlin_kotlin.$_$.zc;
  var asReversed = kotlin_kotlin.$_$.j7;
  var ArrayDeque_init_$Create$ = kotlin_kotlin.$_$.n;
  var get_lastIndex = kotlin_kotlin.$_$.z8;
  var toList_0 = kotlin_kotlin.$_$.ua;
  var getBooleanHashCode = kotlin_kotlin.$_$.vc;
  var getKClass = kotlin_kotlin.$_$.e;
  var copyToArray = kotlin_kotlin.$_$.b8;
  var arrayListOf = kotlin_kotlin.$_$.c7;
  var distinct = kotlin_kotlin.$_$.c8;
  var TimedValue = kotlin_kotlin.$_$.hi;
  var ArrayDeque_init_$Create$_0 = kotlin_kotlin.$_$.m;
  var ThreadLocalRef = kotlin_co_touchlab_stately_concurrency.$_$.a;
  var removeAll = kotlin_kotlin.$_$.v9;
  var addAll_0 = kotlin_kotlin.$_$.a7;
  var _Duration___get_inWholeMicroseconds__impl__8oe8vv = kotlin_kotlin.$_$.r2;
  var initMetadataForObject = kotlin_kotlin.$_$.gd;
  var println = kotlin_kotlin.$_$.ec;
  var Companion_getInstance = kotlin_kotlin.$_$.g5;
  var Exception_init_$Create$ = kotlin_kotlin.$_$.q1;
  var split = kotlin_kotlin.$_$.bh;
  var LazyThreadSafetyMode_NONE_getInstance = kotlin_kotlin.$_$.j;
  var ConcurrentMutableMap_init_$Create$ = kotlin_co_touchlab_stately_concurrent_collections.$_$.a;
  var ConcurrentMutableSet_init_$Create$ = kotlin_co_touchlab_stately_concurrent_collections.$_$.b;
  //endregion
  //region block: pre-declaration
  initMetadataForClass(Koin, 'Koin', Koin);
  initMetadataForCompanion(Companion);
  initMetadataForClass(KoinApplication, 'KoinApplication');
  initMetadataForClass(KoinInternalApi, 'KoinInternalApi', VOID, VOID, [Annotation]);
  initMetadataForClass(KoinExperimentalAPI, 'KoinExperimentalAPI', VOID, VOID, [Annotation]);
  function getKoin() {
    return KoinPlatformTools_getInstance().defaultContext_m5e9ci_k$().get_26vq_k$();
  }
  initMetadataForInterface(KoinComponent, 'KoinComponent');
  initMetadataForInterface(KoinScopeComponent, 'KoinScopeComponent', VOID, VOID, [KoinComponent]);
  function loadKoinModules$default(module_0, createEagerInstances, $super) {
    createEagerInstances = createEagerInstances === VOID ? false : createEagerInstances;
    var tmp;
    if ($super === VOID) {
      this.loadKoinModules_pgeopx_k$(module_0, createEagerInstances);
      tmp = Unit_getInstance();
    } else {
      tmp = $super.loadKoinModules_pgeopx_k$.call(this, module_0, createEagerInstances);
    }
    return tmp;
  }
  function loadKoinModules$default_0(modules, createEagerInstances, $super) {
    createEagerInstances = createEagerInstances === VOID ? false : createEagerInstances;
    var tmp;
    if ($super === VOID) {
      this.loadKoinModules_vsyvvn_k$(modules, createEagerInstances);
      tmp = Unit_getInstance();
    } else {
      tmp = $super.loadKoinModules_vsyvvn_k$.call(this, modules, createEagerInstances);
    }
    return tmp;
  }
  initMetadataForInterface(KoinContext, 'KoinContext');
  initMetadataForClass(BeanDefinition, 'BeanDefinition');
  initMetadataForClass(Kind, 'Kind', VOID, Enum);
  initMetadataForClass(Callbacks, 'Callbacks', Callbacks);
  initMetadataForClass(KoinDefinition, 'KoinDefinition');
  initMetadataForClass(ClosedScopeException, 'ClosedScopeException', VOID, Exception);
  initMetadataForClass(DefinitionOverrideException, 'DefinitionOverrideException', VOID, Exception);
  initMetadataForClass(DefinitionParameterException, 'DefinitionParameterException', VOID, Exception);
  initMetadataForClass(InstanceCreationException, 'InstanceCreationException', VOID, Exception);
  initMetadataForClass(KoinApplicationAlreadyStartedException, 'KoinApplicationAlreadyStartedException', VOID, Exception);
  initMetadataForClass(MissingPropertyException, 'MissingPropertyException', VOID, Exception);
  initMetadataForClass(MissingScopeValueException, 'MissingScopeValueException', VOID, Exception);
  initMetadataForClass(NoDefinitionFoundException, 'NoDefinitionFoundException', VOID, Exception);
  initMetadataForClass(NoParameterFoundException, 'NoParameterFoundException', VOID, Exception);
  initMetadataForClass(ScopeAlreadyCreatedException, 'ScopeAlreadyCreatedException', VOID, Exception);
  initMetadataForClass(ScopeNotCreatedException, 'ScopeNotCreatedException', VOID, Exception);
  initMetadataForClass(ExtensionManager, 'ExtensionManager');
  initMetadataForInterface(KoinExtension, 'KoinExtension');
  initMetadataForClass(InstanceFactory, 'InstanceFactory');
  initMetadataForClass(FactoryInstanceFactory, 'FactoryInstanceFactory', VOID, InstanceFactory);
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(ResolutionContext, 'ResolutionContext');
  initMetadataForClass(NoClass, 'NoClass', NoClass);
  initMetadataForClass(ScopedInstanceFactory, 'ScopedInstanceFactory', VOID, InstanceFactory);
  initMetadataForClass(SingleInstanceFactory, 'SingleInstanceFactory', VOID, InstanceFactory);
  initMetadataForClass(Logger, 'Logger');
  initMetadataForClass(EmptyLogger, 'EmptyLogger', EmptyLogger, Logger);
  initMetadataForClass(Level, 'Level', VOID, Enum);
  initMetadataForClass(KoinApplicationDslMarker, 'KoinApplicationDslMarker', VOID, VOID, [Annotation]);
  initMetadataForClass(KoinDslMarker, 'KoinDslMarker', VOID, VOID, [Annotation]);
  initMetadataForClass(Module, 'Module', Module);
  initMetadataForClass(KoinOption, 'KoinOption', VOID, Enum);
  initMetadataForClass(ParametersHolder, 'ParametersHolder', ParametersHolder);
  initMetadataForInterface(Qualifier, 'Qualifier');
  initMetadataForClass(StringQualifier, 'StringQualifier', VOID, VOID, [Qualifier]);
  initMetadataForClass(TypeQualifier, 'TypeQualifier', VOID, VOID, [Qualifier]);
  initMetadataForClass(InstanceRegistry, 'InstanceRegistry');
  initMetadataForClass(OptionRegistry, 'OptionRegistry', OptionRegistry);
  initMetadataForClass(PropertyRegistry, 'PropertyRegistry');
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(ScopeRegistry, 'ScopeRegistry');
  initMetadataForInterface(InstanceResolver, 'InstanceResolver');
  initMetadataForClass(CoreResolver, 'CoreResolver', VOID, VOID, [InstanceResolver]);
  initMetadataForInterface(ResolutionExtension, 'ResolutionExtension');
  initMetadataForClass(Scope, 'Scope');
  initMetadataForInterface(ScopeCallback, 'ScopeCallback');
  initMetadataForClass(ScopeDSL, 'ScopeDSL');
  initMetadataForObject(GlobalContext, 'GlobalContext', VOID, VOID, [KoinContext]);
  initMetadataForClass(PrintLogger, 'PrintLogger', PrintLogger, Logger);
  initMetadataForObject(KoinPlatformTools, 'KoinPlatformTools');
  //endregion
  function _set_logger__t1fpfd($this, _set____db54di) {
    $this.logger_1 = _set____db54di;
  }
  function Koin() {
    this.logger_1 = new EmptyLogger();
    this.resolver_1 = new CoreResolver(this);
    this.scopeRegistry_1 = new ScopeRegistry(this);
    this.instanceRegistry_1 = new InstanceRegistry(this);
    this.propertyRegistry_1 = new PropertyRegistry(this);
    this.extensionManager_1 = new ExtensionManager(this);
    this.optionRegistry_1 = new OptionRegistry();
  }
  protoOf(Koin).get_logger_g9gejd_k$ = function () {
    return this.logger_1;
  };
  protoOf(Koin).get_resolver_xkyg9b_k$ = function () {
    return this.resolver_1;
  };
  protoOf(Koin).get_scopeRegistry_7zu3y0_k$ = function () {
    return this.scopeRegistry_1;
  };
  protoOf(Koin).get_instanceRegistry_jmeu6d_k$ = function () {
    return this.instanceRegistry_1;
  };
  protoOf(Koin).get_propertyRegistry_kqppff_k$ = function () {
    return this.propertyRegistry_1;
  };
  protoOf(Koin).get_extensionManager_eii7d5_k$ = function () {
    return this.extensionManager_1;
  };
  protoOf(Koin).get_optionRegistry_epkz6t_k$ = function () {
    return this.optionRegistry_1;
  };
  protoOf(Koin).setupLogger_8irynp_k$ = function (logger) {
    var tmp = this.logger_1;
    if (tmp instanceof EmptyLogger) {
      this.logger_1 = logger;
    } else {
      // Inline function 'kotlin.error' call
      var message = "Trying to register Koin logger '" + toString(logger) + "' but " + toString(this.logger_1) + ' is already registered!';
      throw IllegalStateException_init_$Create$(toString(message));
    }
  };
  protoOf(Koin).get_80ko8d_k$ = function (clazz, qualifier, parameters) {
    return this.scopeRegistry_1.get_rootScope_60k1zr_k$().get_80ko8d_k$(clazz, qualifier, parameters);
  };
  protoOf(Koin).get$default_drfz2l_k$ = function (clazz, qualifier, parameters, $super) {
    qualifier = qualifier === VOID ? null : qualifier;
    parameters = parameters === VOID ? null : parameters;
    return $super === VOID ? this.get_80ko8d_k$(clazz, qualifier, parameters) : $super.get_80ko8d_k$.call(this, clazz, qualifier, parameters);
  };
  protoOf(Koin).getOrNull_o6mr2b_k$ = function (clazz, qualifier, parameters) {
    return this.scopeRegistry_1.get_rootScope_60k1zr_k$().getOrNull_o6mr2b_k$(clazz, qualifier, parameters);
  };
  protoOf(Koin).getOrNull$default_ms9o3b_k$ = function (clazz, qualifier, parameters, $super) {
    qualifier = qualifier === VOID ? null : qualifier;
    parameters = parameters === VOID ? null : parameters;
    return $super === VOID ? this.getOrNull_o6mr2b_k$(clazz, qualifier, parameters) : $super.getOrNull_o6mr2b_k$.call(this, clazz, qualifier, parameters);
  };
  protoOf(Koin).createScope_wkhlr1_k$ = function (scopeId, qualifier, source, scopeArchetype) {
    return this.scopeRegistry_1.createScope_e0n62g_k$(scopeId, qualifier, source, scopeArchetype);
  };
  protoOf(Koin).createScope$default_eryxej_k$ = function (scopeId, qualifier, source, scopeArchetype, $super) {
    source = source === VOID ? null : source;
    scopeArchetype = scopeArchetype === VOID ? null : scopeArchetype;
    return $super === VOID ? this.createScope_wkhlr1_k$(scopeId, qualifier, source, scopeArchetype) : $super.createScope_wkhlr1_k$.call(this, scopeId, qualifier, source, scopeArchetype);
  };
  protoOf(Koin).createScope_vgypkn_k$ = function (t) {
    var scopeId = getScopeId(t);
    var qualifier = getScopeName(t);
    return this.scopeRegistry_1.createScope$default_37wv7p_k$(scopeId, qualifier, null);
  };
  protoOf(Koin).getOrCreateScope_esa8so_k$ = function (scopeId, qualifier, source) {
    var tmp0_elvis_lhs = this.scopeRegistry_1.getScopeOrNull_jhw04p_k$(scopeId);
    return tmp0_elvis_lhs == null ? this.createScope$default_eryxej_k$(scopeId, qualifier, source) : tmp0_elvis_lhs;
  };
  protoOf(Koin).getOrCreateScope$default_600prd_k$ = function (scopeId, qualifier, source, $super) {
    source = source === VOID ? null : source;
    return $super === VOID ? this.getOrCreateScope_esa8so_k$(scopeId, qualifier, source) : $super.getOrCreateScope_esa8so_k$.call(this, scopeId, qualifier, source);
  };
  protoOf(Koin).getScope_tojh0k_k$ = function (scopeId) {
    var tmp0_elvis_lhs = this.scopeRegistry_1.getScopeOrNull_jhw04p_k$(scopeId);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw new ScopeNotCreatedException("No scope found for id '" + scopeId + "'");
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(Koin).getScopeOrNull_d5lpe6_k$ = function (scopeId) {
    return this.scopeRegistry_1.getScopeOrNull_jhw04p_k$(scopeId);
  };
  protoOf(Koin).deleteScope_p820yn_k$ = function (scopeId) {
    this.scopeRegistry_1.deleteScope_bx616i_k$(scopeId);
  };
  protoOf(Koin).getProperty_c8t5i6_k$ = function (key, defaultValue) {
    var tmp0_elvis_lhs = this.propertyRegistry_1.getProperty_queixn_k$(key);
    return tmp0_elvis_lhs == null ? defaultValue : tmp0_elvis_lhs;
  };
  protoOf(Koin).getProperty_uqr2j4_k$ = function (key) {
    return this.propertyRegistry_1.getProperty_queixn_k$(key);
  };
  protoOf(Koin).setProperty_4bjgqz_k$ = function (key, value) {
    this.propertyRegistry_1.saveProperty_qwjh80_k$(key, value);
  };
  protoOf(Koin).deleteProperty_94w4qe_k$ = function (key) {
    this.propertyRegistry_1.deleteProperty_94w4qe_k$(key);
  };
  protoOf(Koin).close_yn9xrc_k$ = function () {
    this.scopeRegistry_1.close_w9j6zn_k$();
    this.instanceRegistry_1.close_w9j6zn_k$();
    this.propertyRegistry_1.close_yn9xrc_k$();
    this.extensionManager_1.close_yn9xrc_k$();
  };
  protoOf(Koin).loadModules_wryunp_k$ = function (modules, allowOverride, createEagerInstances) {
    var flattedModules = flatten(modules);
    this.instanceRegistry_1.loadModules_ti383p_k$(flattedModules, allowOverride);
    this.scopeRegistry_1.loadScopes_dez92v_k$(flattedModules);
    if (createEagerInstances) {
      this.createEagerInstances_b5l376_k$();
    }
  };
  protoOf(Koin).loadModules$default_98npob_k$ = function (modules, allowOverride, createEagerInstances, $super) {
    allowOverride = allowOverride === VOID ? true : allowOverride;
    createEagerInstances = createEagerInstances === VOID ? false : createEagerInstances;
    var tmp;
    if ($super === VOID) {
      this.loadModules_wryunp_k$(modules, allowOverride, createEagerInstances);
      tmp = Unit_getInstance();
    } else {
      tmp = $super.loadModules_wryunp_k$.call(this, modules, allowOverride, createEagerInstances);
    }
    return tmp;
  };
  protoOf(Koin).unloadModules_7hifhu_k$ = function (modules) {
    var flattedModules = flatten(modules);
    this.instanceRegistry_1.unloadModules_vtlbs7_k$(flattedModules);
  };
  protoOf(Koin).createEagerInstances_b5l376_k$ = function () {
    this.logger_1.debug_fck32h_k$('Create eager instances ...');
    // Inline function 'kotlin.time.measureTime' call
    // Inline function 'kotlin.time.measureTime' call
    var mark = Monotonic_getInstance().markNow_ns2ype_k$();
    this.instanceRegistry_1.createAllEagerInstances_rtby46_k$();
    var duration = ValueTimeMark__elapsedNow_impl_eonqvs(mark);
    this.logger_1.debug_fck32h_k$('Created eager instances in ' + get_inMs(duration) + ' ms');
  };
  function _set_allowOverride__dpyqb4($this, _set____db54di) {
    $this.allowOverride_1 = _set____db54di;
  }
  function _get_allowOverride__1hss78($this) {
    return $this.allowOverride_1;
  }
  function loadModules($this, modules) {
    $this.koin_1.loadModules_wryunp_k$(modules, $this.allowOverride_1, false);
  }
  function Companion() {
    Companion_instance = this;
  }
  protoOf(Companion).init_1xdsg_k$ = function () {
    var app = new KoinApplication();
    return app;
  };
  var Companion_instance;
  function Companion_getInstance_0() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function KoinApplication() {
    Companion_getInstance_0();
    this.koin_1 = new Koin();
    this.allowOverride_1 = true;
  }
  protoOf(KoinApplication).get_koin_wopbyq_k$ = function () {
    return this.koin_1;
  };
  protoOf(KoinApplication).modules_5mo3b5_k$ = function (modules) {
    return this.modules_r3qc1t_k$(listOf(modules));
  };
  protoOf(KoinApplication).modules_sihqt1_k$ = function (modules) {
    return this.modules_r3qc1t_k$(toList(modules));
  };
  protoOf(KoinApplication).modules_r3qc1t_k$ = function (modules) {
    var tmp0 = this.koin_1.get_logger_g9gejd_k$();
    // Inline function 'org.koin.core.logger.Logger.isAt' call
    var lvl = Level_INFO_getInstance();
    if (tmp0.get_level_ium7h7_k$().compareTo_30rs7w_k$(lvl) <= 0) {
      // Inline function 'kotlin.time.measureTime' call
      // Inline function 'kotlin.time.measureTime' call
      var mark = Monotonic_getInstance().markNow_ns2ype_k$();
      loadModules(this, modules);
      var duration = ValueTimeMark__elapsedNow_impl_eonqvs(mark);
      var count = this.koin_1.get_instanceRegistry_jmeu6d_k$().size_23och_k$();
      this.koin_1.get_logger_g9gejd_k$().display_r45kqo_k$(Level_INFO_getInstance(), 'Started ' + count + ' definitions in ' + get_inMs(duration) + ' ms');
    } else {
      loadModules(this, modules);
    }
    return this;
  };
  protoOf(KoinApplication).createEagerInstances_b5l376_k$ = function () {
    this.koin_1.createEagerInstances_b5l376_k$();
  };
  protoOf(KoinApplication).allowOverride_uzcslc_k$ = function (override) {
    this.allowOverride_1 = override;
  };
  protoOf(KoinApplication).properties_die9e6_k$ = function (values) {
    this.koin_1.get_propertyRegistry_kqppff_k$().saveProperties_qx721n_k$(values);
    return this;
  };
  protoOf(KoinApplication).options_ba3wii_k$ = function (optionValue) {
    this.koin_1.get_optionRegistry_epkz6t_k$().setValues_hlit6j_k$(toMap(optionValue));
    return this;
  };
  protoOf(KoinApplication).logger_5nhcko_k$ = function (logger) {
    this.koin_1.setupLogger_8irynp_k$(logger);
    return this;
  };
  protoOf(KoinApplication).printLogger_8bdywf_k$ = function (level) {
    this.koin_1.setupLogger_8irynp_k$(KoinPlatformTools_getInstance().defaultLogger_loj8wr_k$(level));
    return this;
  };
  protoOf(KoinApplication).printLogger$default_wn3y2s_k$ = function (level, $super) {
    level = level === VOID ? Level_INFO_getInstance() : level;
    return $super === VOID ? this.printLogger_8bdywf_k$(level) : $super.printLogger_8bdywf_k$.call(this, level);
  };
  protoOf(KoinApplication).close_yn9xrc_k$ = function () {
    this.koin_1.close_yn9xrc_k$();
  };
  protoOf(KoinApplication).unloadModules_xtfh3n_k$ = function (modules) {
    this.koin_1.unloadModules_7hifhu_k$(modules);
  };
  protoOf(KoinApplication).unloadModules_m7h18r_k$ = function (module_0) {
    this.koin_1.unloadModules_7hifhu_k$(listOf(module_0));
  };
  function KoinInternalApi() {
  }
  protoOf(KoinInternalApi).equals = function (other) {
    if (!(other instanceof KoinInternalApi))
      return false;
    other instanceof KoinInternalApi || THROW_CCE();
    return true;
  };
  protoOf(KoinInternalApi).hashCode = function () {
    return 0;
  };
  protoOf(KoinInternalApi).toString = function () {
    return '@org.koin.core.annotation.KoinInternalApi(' + ')';
  };
  function KoinExperimentalAPI() {
  }
  protoOf(KoinExperimentalAPI).equals = function (other) {
    if (!(other instanceof KoinExperimentalAPI))
      return false;
    other instanceof KoinExperimentalAPI || THROW_CCE();
    return true;
  };
  protoOf(KoinExperimentalAPI).hashCode = function () {
    return 0;
  };
  protoOf(KoinExperimentalAPI).toString = function () {
    return '@org.koin.core.annotation.KoinExperimentalAPI(' + ')';
  };
  function KoinComponent() {
  }
  function KoinScopeComponent() {
  }
  function getScopeId(_this__u8e3s4) {
    return getFullName(getKClassFromExpression(_this__u8e3s4)) + '@' + hashCode(_this__u8e3s4);
  }
  function getScopeName(_this__u8e3s4) {
    return new TypeQualifier(getKClassFromExpression(_this__u8e3s4));
  }
  function KoinContext() {
  }
  function BeanDefinition$toString$lambda(it) {
    return getFullName(it);
  }
  function BeanDefinition(scopeQualifier, primaryType, qualifier, definition, kind, secondaryTypes) {
    qualifier = qualifier === VOID ? null : qualifier;
    secondaryTypes = secondaryTypes === VOID ? emptyList() : secondaryTypes;
    this.scopeQualifier_1 = scopeQualifier;
    this.primaryType_1 = primaryType;
    this.qualifier_1 = qualifier;
    this.definition_1 = definition;
    this.kind_1 = kind;
    this.secondaryTypes_1 = secondaryTypes;
    this.callbacks_1 = new Callbacks();
    this._createdAtStart_1 = false;
  }
  protoOf(BeanDefinition).get_scopeQualifier_eby6kf_k$ = function () {
    return this.scopeQualifier_1;
  };
  protoOf(BeanDefinition).get_primaryType_gbcb1_k$ = function () {
    return this.primaryType_1;
  };
  protoOf(BeanDefinition).set_qualifier_ov6axa_k$ = function (_set____db54di) {
    this.qualifier_1 = _set____db54di;
  };
  protoOf(BeanDefinition).get_qualifier_c4gvsv_k$ = function () {
    return this.qualifier_1;
  };
  protoOf(BeanDefinition).get_definition_y2whcs_k$ = function () {
    return this.definition_1;
  };
  protoOf(BeanDefinition).get_kind_wop7ml_k$ = function () {
    return this.kind_1;
  };
  protoOf(BeanDefinition).set_secondaryTypes_oxpj23_k$ = function (_set____db54di) {
    this.secondaryTypes_1 = _set____db54di;
  };
  protoOf(BeanDefinition).get_secondaryTypes_du752m_k$ = function () {
    return this.secondaryTypes_1;
  };
  protoOf(BeanDefinition).set_callbacks_8s1r2a_k$ = function (_set____db54di) {
    this.callbacks_1 = _set____db54di;
  };
  protoOf(BeanDefinition).get_callbacks_8qyswr_k$ = function () {
    return this.callbacks_1;
  };
  protoOf(BeanDefinition).set__createdAtStart_9cnhu7_k$ = function (_set____db54di) {
    this._createdAtStart_1 = _set____db54di;
  };
  protoOf(BeanDefinition).get__createdAtStart_5di9ug_k$ = function () {
    return this._createdAtStart_1;
  };
  protoOf(BeanDefinition).toString = function () {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(91));
    this_0.append_t8pm91_k$(this.kind_1);
    this_0.append_22ad7x_k$(": '");
    this_0.append_22ad7x_k$(getFullName(this.primaryType_1));
    this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(39));
    if (!(this.qualifier_1 == null)) {
      this_0.append_22ad7x_k$(',qualifier:');
      this_0.append_t8pm91_k$(this.qualifier_1);
    }
    if (!equals(this.scopeQualifier_1, Companion_getInstance_2().get_rootScopeQualifier_ohxkho_k$())) {
      this_0.append_22ad7x_k$(',scope:');
      this_0.append_t8pm91_k$(this.scopeQualifier_1);
    }
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.secondaryTypes_1.isEmpty_y1axqb_k$()) {
      this_0.append_22ad7x_k$(',binds:');
      var tmp = this.secondaryTypes_1;
      joinTo(tmp, this_0, ',', VOID, VOID, VOID, VOID, BeanDefinition$toString$lambda);
    }
    this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(93));
    return this_0.toString();
  };
  protoOf(BeanDefinition).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof BeanDefinition))
      THROW_CCE();
    if (!this.primaryType_1.equals(other.primaryType_1))
      return false;
    if (!equals(this.qualifier_1, other.qualifier_1))
      return false;
    if (!equals(this.scopeQualifier_1, other.scopeQualifier_1))
      return false;
    return true;
  };
  protoOf(BeanDefinition).hasType_kftgse_k$ = function (clazz) {
    return this.primaryType_1.equals(clazz) || this.secondaryTypes_1.contains_aljjnj_k$(clazz);
  };
  protoOf(BeanDefinition).is_cbzrid_k$ = function (clazz, qualifier, scopeDefinition) {
    var tmp;
    var tmp_0;
    // Inline function 'org.koin.core.definition.BeanDefinition.hasType' call
    if (this.primaryType_1.equals(clazz) || this.secondaryTypes_1.contains_aljjnj_k$(clazz)) {
      tmp_0 = equals(this.qualifier_1, qualifier);
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(this.scopeQualifier_1, scopeDefinition);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(BeanDefinition).hashCode = function () {
    var tmp0_safe_receiver = this.qualifier_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode(tmp0_safe_receiver);
    var result = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    result = imul(31, result) + this.primaryType_1.hashCode() | 0;
    result = imul(31, result) + hashCode(this.scopeQualifier_1) | 0;
    return result;
  };
  function indexKey(clazz, typeQualifier, scopeQualifier) {
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    this_0.append_22ad7x_k$(getFullName(clazz));
    this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(58));
    var tmp1_elvis_lhs = typeQualifier == null ? null : typeQualifier.get_value_j01efc_k$();
    this_0.append_22ad7x_k$(tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs);
    this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(58));
    this_0.append_t8pm91_k$(scopeQualifier);
    return this_0.toString();
  }
  var Kind_Singleton_instance;
  var Kind_Factory_instance;
  var Kind_Scoped_instance;
  function values() {
    return [Kind_Singleton_getInstance(), Kind_Factory_getInstance(), Kind_Scoped_getInstance()];
  }
  function valueOf(value) {
    switch (value) {
      case 'Singleton':
        return Kind_Singleton_getInstance();
      case 'Factory':
        return Kind_Factory_getInstance();
      case 'Scoped':
        return Kind_Scoped_getInstance();
      default:
        Kind_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  function get_entries() {
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var Kind_entriesInitialized;
  function Kind_initEntries() {
    if (Kind_entriesInitialized)
      return Unit_getInstance();
    Kind_entriesInitialized = true;
    Kind_Singleton_instance = new Kind('Singleton', 0);
    Kind_Factory_instance = new Kind('Factory', 1);
    Kind_Scoped_instance = new Kind('Scoped', 2);
  }
  var $ENTRIES;
  function Kind(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Kind_Singleton_getInstance() {
    Kind_initEntries();
    return Kind_Singleton_instance;
  }
  function Kind_Factory_getInstance() {
    Kind_initEntries();
    return Kind_Factory_instance;
  }
  function Kind_Scoped_getInstance() {
    Kind_initEntries();
    return Kind_Scoped_instance;
  }
  function Callbacks(onClose) {
    onClose = onClose === VOID ? null : onClose;
    this.onClose_1 = onClose;
  }
  protoOf(Callbacks).get_onClose_l3bvrk_k$ = function () {
    return this.onClose_1;
  };
  protoOf(Callbacks).component1_7eebsc_k$ = function () {
    return this.onClose_1;
  };
  protoOf(Callbacks).copy_1fqpt8_k$ = function (onClose) {
    return new Callbacks(onClose);
  };
  protoOf(Callbacks).copy$default_9bcw56_k$ = function (onClose, $super) {
    onClose = onClose === VOID ? this.onClose_1 : onClose;
    return $super === VOID ? this.copy_1fqpt8_k$(onClose) : $super.copy_1fqpt8_k$.call(this, onClose);
  };
  protoOf(Callbacks).toString = function () {
    return 'Callbacks(onClose=' + toString_0(this.onClose_1) + ')';
  };
  protoOf(Callbacks).hashCode = function () {
    return this.onClose_1 == null ? 0 : hashCode(this.onClose_1);
  };
  protoOf(Callbacks).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Callbacks))
      return false;
    var tmp0_other_with_cast = other instanceof Callbacks ? other : THROW_CCE();
    if (!equals(this.onClose_1, tmp0_other_with_cast.onClose_1))
      return false;
    return true;
  };
  function KoinDefinition(module_0, factory) {
    this.module_1 = module_0;
    this.factory_1 = factory;
  }
  protoOf(KoinDefinition).get_module_gqgeid_k$ = function () {
    return this.module_1;
  };
  protoOf(KoinDefinition).get_factory_gsiw2n_k$ = function () {
    return this.factory_1;
  };
  protoOf(KoinDefinition).component1_7eebsc_k$ = function () {
    return this.module_1;
  };
  protoOf(KoinDefinition).component2_7eebsb_k$ = function () {
    return this.factory_1;
  };
  protoOf(KoinDefinition).copy_fw2x5j_k$ = function (module_0, factory) {
    return new KoinDefinition(module_0, factory);
  };
  protoOf(KoinDefinition).copy$default_esh854_k$ = function (module_0, factory, $super) {
    module_0 = module_0 === VOID ? this.module_1 : module_0;
    factory = factory === VOID ? this.factory_1 : factory;
    return $super === VOID ? this.copy_fw2x5j_k$(module_0, factory) : $super.copy_fw2x5j_k$.call(this, module_0, factory);
  };
  protoOf(KoinDefinition).toString = function () {
    return 'KoinDefinition(module=' + toString(this.module_1) + ', factory=' + toString(this.factory_1) + ')';
  };
  protoOf(KoinDefinition).hashCode = function () {
    var result = this.module_1.hashCode();
    result = imul(result, 31) + hashCode(this.factory_1) | 0;
    return result;
  };
  protoOf(KoinDefinition).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof KoinDefinition))
      return false;
    var tmp0_other_with_cast = other instanceof KoinDefinition ? other : THROW_CCE();
    if (!this.module_1.equals(tmp0_other_with_cast.module_1))
      return false;
    if (!equals(this.factory_1, tmp0_other_with_cast.factory_1))
      return false;
    return true;
  };
  function ClosedScopeException(msg) {
    Exception_init_$Init$(msg, this);
    captureStack(this, ClosedScopeException);
  }
  function DefinitionOverrideException(msg) {
    Exception_init_$Init$(msg, this);
    captureStack(this, DefinitionOverrideException);
  }
  function DefinitionParameterException(str) {
    Exception_init_$Init$(str, this);
    captureStack(this, DefinitionParameterException);
  }
  function InstanceCreationException(msg, parent) {
    Exception_init_$Init$_0(msg, parent, this);
    captureStack(this, InstanceCreationException);
  }
  function KoinApplicationAlreadyStartedException(msg) {
    Exception_init_$Init$(msg, this);
    captureStack(this, KoinApplicationAlreadyStartedException);
  }
  function MissingPropertyException(msg) {
    Exception_init_$Init$(msg, this);
    captureStack(this, MissingPropertyException);
  }
  function MissingScopeValueException(msg) {
    Exception_init_$Init$(msg, this);
    captureStack(this, MissingScopeValueException);
  }
  function NoDefinitionFoundException(msg) {
    Exception_init_$Init$(msg, this);
    captureStack(this, NoDefinitionFoundException);
  }
  function NoParameterFoundException(msg) {
    Exception_init_$Init$(msg, this);
    captureStack(this, NoParameterFoundException);
  }
  function ScopeAlreadyCreatedException(s) {
    Exception_init_$Init$(s, this);
    captureStack(this, ScopeAlreadyCreatedException);
  }
  function ScopeNotCreatedException(msg) {
    Exception_init_$Init$(msg, this);
    captureStack(this, ScopeNotCreatedException);
  }
  function ExtensionManager(_koin) {
    this._koin_1 = _koin;
    var tmp = this;
    // Inline function 'kotlin.collections.hashMapOf' call
    tmp.extensions_1 = HashMap_init_$Create$();
  }
  protoOf(ExtensionManager).get__koin_y6qn0a_k$ = function () {
    return this._koin_1;
  };
  protoOf(ExtensionManager).get_extensions_sis17s_k$ = function () {
    return this.extensions_1;
  };
  protoOf(ExtensionManager).registerExtension_t5qwzt_k$ = function (id, extension) {
    // Inline function 'kotlin.collections.set' call
    this.extensions_1.put_4fpzoq_k$(id, extension);
    extension.onRegister_cy2cmw_k$(this._koin_1);
  };
  protoOf(ExtensionManager).close_yn9xrc_k$ = function () {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = this.extensions_1.get_values_ksazhn_k$().iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      element.onClose_84idtj_k$();
    }
  };
  function KoinExtension() {
  }
  function FactoryInstanceFactory(beanDefinition) {
    InstanceFactory.call(this, beanDefinition);
  }
  protoOf(FactoryInstanceFactory).isCreated_fnj2vx_k$ = function (context) {
    return false;
  };
  protoOf(FactoryInstanceFactory).drop_kiuzvc_k$ = function (scope) {
    var tmp0_safe_receiver = this.get_beanDefinition_b177zg_k$().get_callbacks_8qyswr_k$().get_onClose_l3bvrk_k$();
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver(null);
  };
  protoOf(FactoryInstanceFactory).dropAll_wm06si_k$ = function () {
  };
  protoOf(FactoryInstanceFactory).get_at8kkk_k$ = function (context) {
    return this.create_b0uy66_k$(context);
  };
  function Companion_0() {
    Companion_instance_0 = this;
    this.ERROR_SEPARATOR_1 = '\n\t';
  }
  protoOf(Companion_0).get_ERROR_SEPARATOR_l3t0ed_k$ = function () {
    return this.ERROR_SEPARATOR_1;
  };
  var Companion_instance_0;
  function Companion_getInstance_1() {
    if (Companion_instance_0 == null)
      new Companion_0();
    return Companion_instance_0;
  }
  function InstanceFactory(beanDefinition) {
    Companion_getInstance_1();
    this.beanDefinition_1 = beanDefinition;
  }
  protoOf(InstanceFactory).get_beanDefinition_b177zg_k$ = function () {
    return this.beanDefinition_1;
  };
  protoOf(InstanceFactory).create_b0uy66_k$ = function (context) {
    context.get_logger_g9gejd_k$().debug_fck32h_k$("| (+) '" + this.beanDefinition_1.toString() + "'");
    try {
      var tmp0_elvis_lhs = context.get_parameters_cl4rkd_k$();
      var parameters = tmp0_elvis_lhs == null ? emptyParametersHolder() : tmp0_elvis_lhs;
      return this.beanDefinition_1.get_definition_y2whcs_k$()(context.get_scope_iyfcq3_k$(), parameters);
    } catch ($p) {
      if ($p instanceof Exception) {
        var e = $p;
        var stack = KoinPlatformTools_getInstance().getStackTrace_pop6za_k$(e);
        context.get_logger_g9gejd_k$().error_5zor4u_k$("* Instance creation error : could not create instance for '" + this.beanDefinition_1.toString() + "': " + stack);
        throw new InstanceCreationException("Could not create instance for '" + this.beanDefinition_1.toString() + "'", e);
      } else {
        throw $p;
      }
    }
  };
  protoOf(InstanceFactory).isCreated$default_u8xftm_k$ = function (context, $super) {
    context = context === VOID ? null : context;
    return $super === VOID ? this.isCreated_fnj2vx_k$(context) : $super.isCreated_fnj2vx_k$.call(this, context);
  };
  protoOf(InstanceFactory).drop$default_actzlz_k$ = function (scope, $super) {
    scope = scope === VOID ? null : scope;
    var tmp;
    if ($super === VOID) {
      this.drop_kiuzvc_k$(scope);
      tmp = Unit_getInstance();
    } else {
      tmp = $super.drop_kiuzvc_k$.call(this, scope);
    }
    return tmp;
  };
  function ResolutionContext(logger, scope, clazz, qualifier, parameters) {
    qualifier = qualifier === VOID ? null : qualifier;
    parameters = parameters === VOID ? null : parameters;
    this.logger_1 = logger;
    this.scope_1 = scope;
    this.clazz_1 = clazz;
    this.qualifier_1 = qualifier;
    this.parameters_1 = parameters;
    this.debugTag_1 = "t:'" + getFullName(this.clazz_1) + "' - q:'" + toString_0(this.qualifier_1) + "'";
    this.scopeArchetype_1 = null;
  }
  protoOf(ResolutionContext).get_logger_g9gejd_k$ = function () {
    return this.logger_1;
  };
  protoOf(ResolutionContext).get_scope_iyfcq3_k$ = function () {
    return this.scope_1;
  };
  protoOf(ResolutionContext).get_clazz_ips3zj_k$ = function () {
    return this.clazz_1;
  };
  protoOf(ResolutionContext).get_qualifier_c4gvsv_k$ = function () {
    return this.qualifier_1;
  };
  protoOf(ResolutionContext).get_parameters_cl4rkd_k$ = function () {
    return this.parameters_1;
  };
  protoOf(ResolutionContext).get_debugTag_mqsm40_k$ = function () {
    return this.debugTag_1;
  };
  protoOf(ResolutionContext).set_scopeArchetype_x9fj76_k$ = function (_set____db54di) {
    this.scopeArchetype_1 = _set____db54di;
  };
  protoOf(ResolutionContext).get_scopeArchetype_7cuyla_k$ = function () {
    return this.scopeArchetype_1;
  };
  protoOf(ResolutionContext).newContextForScope_nj0s84_k$ = function (s) {
    var rc = new ResolutionContext(this.logger_1, s, this.clazz_1, this.qualifier_1, this.parameters_1);
    rc.scopeArchetype_1 = s.get_scopeArchetype_7cuyla_k$();
    return rc;
  };
  function NoClass() {
  }
  function _set_values__uvbruz($this, _set____db54di) {
    $this.values_1 = _set____db54di;
  }
  function _get_values__tel787($this) {
    return $this.values_1;
  }
  function ScopedInstanceFactory$get$lambda(this$0, $context) {
    return function () {
      var tmp;
      if (!this$0.isCreated_fnj2vx_k$($context) && this$0.holdInstance_1) {
        var tmp0 = this$0.values_1;
        var tmp2 = $context.get_scope_iyfcq3_k$().get_id_kntnx8_k$();
        // Inline function 'kotlin.collections.set' call
        var value = protoOf(InstanceFactory).create_b0uy66_k$.call(this$0, $context);
        tmp0.put_4fpzoq_k$(tmp2, value);
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function ScopedInstanceFactory(beanDefinition, holdInstance) {
    holdInstance = holdInstance === VOID ? true : holdInstance;
    InstanceFactory.call(this, beanDefinition);
    this.holdInstance_1 = holdInstance;
    var tmp = this;
    // Inline function 'kotlin.collections.hashMapOf' call
    tmp.values_1 = HashMap_init_$Create$();
  }
  protoOf(ScopedInstanceFactory).get_holdInstance_9bzz2b_k$ = function () {
    return this.holdInstance_1;
  };
  protoOf(ScopedInstanceFactory).size_23och_k$ = function () {
    return this.values_1.get_size_woubt6_k$();
  };
  protoOf(ScopedInstanceFactory).saveValue_z3h9pw_k$ = function (id, value) {
    // Inline function 'kotlin.collections.set' call
    this.values_1.put_4fpzoq_k$(id, value);
  };
  protoOf(ScopedInstanceFactory).isCreated_fnj2vx_k$ = function (context) {
    var tmp0 = this.values_1;
    var tmp1_safe_receiver = context == null ? null : context.get_scope_iyfcq3_k$();
    // Inline function 'kotlin.collections.get' call
    var key = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.get_id_kntnx8_k$();
    return !((isInterface(tmp0, KtMap) ? tmp0 : THROW_CCE()).get_wei43m_k$(key) == null);
  };
  protoOf(ScopedInstanceFactory).drop_kiuzvc_k$ = function (scope) {
    if (scope == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp0_safe_receiver = this.get_beanDefinition_b177zg_k$().get_callbacks_8qyswr_k$().get_onClose_l3bvrk_k$();
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(this.values_1.get_wei43m_k$(scope.get_id_kntnx8_k$()));
      this.values_1.remove_gppy8k_k$(scope.get_id_kntnx8_k$());
    }
  };
  protoOf(ScopedInstanceFactory).create_b0uy66_k$ = function (context) {
    var tmp;
    if (this.values_1.get_wei43m_k$(context.get_scope_iyfcq3_k$().get_id_kntnx8_k$()) == null) {
      tmp = protoOf(InstanceFactory).create_b0uy66_k$.call(this, context);
    } else {
      var tmp0_elvis_lhs = this.values_1.get_wei43m_k$(context.get_scope_iyfcq3_k$().get_id_kntnx8_k$());
      var tmp_0;
      if (tmp0_elvis_lhs == null) {
        throw new MissingScopeValueException('Factory.create - Scoped instance not found for ' + context.get_scope_iyfcq3_k$().get_id_kntnx8_k$() + ' in ' + this.get_beanDefinition_b177zg_k$().toString());
      } else {
        tmp_0 = tmp0_elvis_lhs;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(ScopedInstanceFactory).get_at8kkk_k$ = function (context) {
    if (!equals(context.get_scope_iyfcq3_k$().get_scopeQualifier_eby6kf_k$(), this.get_beanDefinition_b177zg_k$().get_scopeQualifier_eby6kf_k$()) && !equals(context.get_scopeArchetype_7cuyla_k$(), this.get_beanDefinition_b177zg_k$().get_scopeQualifier_eby6kf_k$())) {
      // Inline function 'kotlin.error' call
      var message = 'Wrong Scope qualifier: trying to open instance for ' + context.get_scope_iyfcq3_k$().get_id_kntnx8_k$() + ' in ' + this.get_beanDefinition_b177zg_k$().toString();
      throw IllegalStateException_init_$Create$(toString(message));
    }
    var tmp = KoinPlatformTools_getInstance();
    tmp.synchronized_72old8_k$(this, ScopedInstanceFactory$get$lambda(this, context));
    var tmp0_elvis_lhs = this.values_1.get_wei43m_k$(context.get_scope_iyfcq3_k$().get_id_kntnx8_k$());
    var tmp_0;
    if (tmp0_elvis_lhs == null) {
      throw new MissingScopeValueException('Factory.get -Scoped instance not found for ' + context.get_scope_iyfcq3_k$().get_id_kntnx8_k$() + ' in ' + this.get_beanDefinition_b177zg_k$().toString());
    } else {
      tmp_0 = tmp0_elvis_lhs;
    }
    return tmp_0;
  };
  protoOf(ScopedInstanceFactory).dropAll_wm06si_k$ = function () {
    this.values_1.clear_j9egeb_k$();
  };
  protoOf(ScopedInstanceFactory).refreshInstance_9mc9vg_k$ = function (scopeID, instance) {
    var tmp0 = this.values_1;
    // Inline function 'kotlin.collections.set' call
    var value = !(instance == null) ? instance : THROW_CCE();
    tmp0.put_4fpzoq_k$(scopeID, value);
  };
  function _set_value__lx0xdg($this, _set____db54di) {
    $this.value_1 = _set____db54di;
  }
  function _get_value__a43j40($this) {
    return $this.value_1;
  }
  function getValue($this) {
    var tmp0_elvis_lhs = $this.value_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var message = "Single instance created couldn't return value";
      throw IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function SingleInstanceFactory$get$lambda(this$0, $context) {
    return function () {
      var tmp;
      if (!this$0.isCreated_fnj2vx_k$($context)) {
        this$0.value_1 = this$0.create_b0uy66_k$($context);
        tmp = Unit_getInstance();
      }
      return Unit_getInstance();
    };
  }
  function SingleInstanceFactory(beanDefinition) {
    InstanceFactory.call(this, beanDefinition);
    this.value_1 = null;
  }
  protoOf(SingleInstanceFactory).isCreated_fnj2vx_k$ = function (context) {
    return !(this.value_1 == null);
  };
  protoOf(SingleInstanceFactory).drop_kiuzvc_k$ = function (scope) {
    var tmp0_safe_receiver = this.get_beanDefinition_b177zg_k$().get_callbacks_8qyswr_k$().get_onClose_l3bvrk_k$();
    if (tmp0_safe_receiver == null)
      null;
    else
      tmp0_safe_receiver(this.value_1);
    this.value_1 = null;
  };
  protoOf(SingleInstanceFactory).dropAll_wm06si_k$ = function () {
    this.drop$default_actzlz_k$();
  };
  protoOf(SingleInstanceFactory).create_b0uy66_k$ = function (context) {
    var tmp;
    if (this.value_1 == null) {
      tmp = protoOf(InstanceFactory).create_b0uy66_k$.call(this, context);
    } else {
      tmp = getValue(this);
    }
    return tmp;
  };
  protoOf(SingleInstanceFactory).get_at8kkk_k$ = function (context) {
    var tmp = KoinPlatformTools_getInstance();
    tmp.synchronized_72old8_k$(this, SingleInstanceFactory$get$lambda(this, context));
    return getValue(this);
  };
  function EmptyLogger() {
    Logger.call(this, Level_NONE_getInstance());
  }
  protoOf(EmptyLogger).display_r45kqo_k$ = function (level, msg) {
  };
  function Logger(level) {
    level = level === VOID ? Level_INFO_getInstance() : level;
    this.level_1 = level;
  }
  protoOf(Logger).set_level_e92jfv_k$ = function (_set____db54di) {
    this.level_1 = _set____db54di;
  };
  protoOf(Logger).get_level_ium7h7_k$ = function () {
    return this.level_1;
  };
  protoOf(Logger).debug_fck32h_k$ = function (msg) {
    this.log_c6dgla_k$(Level_DEBUG_getInstance(), msg);
  };
  protoOf(Logger).info_c8jb2c_k$ = function (msg) {
    this.log_c6dgla_k$(Level_INFO_getInstance(), msg);
  };
  protoOf(Logger).warn_mz9voc_k$ = function (msg) {
    this.log_c6dgla_k$(Level_WARNING_getInstance(), msg);
  };
  protoOf(Logger).error_5zor4u_k$ = function (msg) {
    this.log_c6dgla_k$(Level_ERROR_getInstance(), msg);
  };
  protoOf(Logger).isAt_nsqhkh_k$ = function (lvl) {
    return this.level_1.compareTo_30rs7w_k$(lvl) <= 0;
  };
  protoOf(Logger).log_c6dgla_k$ = function (lvl, msg) {
    // Inline function 'org.koin.core.logger.Logger.isAt' call
    if (this.level_1.compareTo_30rs7w_k$(lvl) <= 0) {
      this.display_r45kqo_k$(lvl, msg);
    }
  };
  protoOf(Logger).log_qhov5w_k$ = function (lvl, msg) {
    // Inline function 'org.koin.core.logger.Logger.isAt' call
    if (this.level_1.compareTo_30rs7w_k$(lvl) <= 0) {
      this.display_r45kqo_k$(lvl, msg());
    }
  };
  var Level_DEBUG_instance;
  var Level_INFO_instance;
  var Level_WARNING_instance;
  var Level_ERROR_instance;
  var Level_NONE_instance;
  function values_0() {
    return [Level_DEBUG_getInstance(), Level_INFO_getInstance(), Level_WARNING_getInstance(), Level_ERROR_getInstance(), Level_NONE_getInstance()];
  }
  function valueOf_0(value) {
    switch (value) {
      case 'DEBUG':
        return Level_DEBUG_getInstance();
      case 'INFO':
        return Level_INFO_getInstance();
      case 'WARNING':
        return Level_WARNING_getInstance();
      case 'ERROR':
        return Level_ERROR_getInstance();
      case 'NONE':
        return Level_NONE_getInstance();
      default:
        Level_initEntries();
        THROW_IAE('No enum constant value.');
        break;
    }
  }
  function get_entries_0() {
    if ($ENTRIES_0 == null)
      $ENTRIES_0 = enumEntries(values_0());
    return $ENTRIES_0;
  }
  var Level_entriesInitialized;
  function Level_initEntries() {
    if (Level_entriesInitialized)
      return Unit_getInstance();
    Level_entriesInitialized = true;
    Level_DEBUG_instance = new Level('DEBUG', 0);
    Level_INFO_instance = new Level('INFO', 1);
    Level_WARNING_instance = new Level('WARNING', 2);
    Level_ERROR_instance = new Level('ERROR', 3);
    Level_NONE_instance = new Level('NONE', 4);
  }
  var $ENTRIES_0;
  function Level(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Level_DEBUG_getInstance() {
    Level_initEntries();
    return Level_DEBUG_instance;
  }
  function Level_INFO_getInstance() {
    Level_initEntries();
    return Level_INFO_instance;
  }
  function Level_WARNING_getInstance() {
    Level_initEntries();
    return Level_WARNING_instance;
  }
  function Level_ERROR_getInstance() {
    Level_initEntries();
    return Level_ERROR_instance;
  }
  function Level_NONE_getInstance() {
    Level_initEntries();
    return Level_NONE_instance;
  }
  function KoinApplicationDslMarker() {
  }
  protoOf(KoinApplicationDslMarker).equals = function (other) {
    if (!(other instanceof KoinApplicationDslMarker))
      return false;
    other instanceof KoinApplicationDslMarker || THROW_CCE();
    return true;
  };
  protoOf(KoinApplicationDslMarker).hashCode = function () {
    return 0;
  };
  protoOf(KoinApplicationDslMarker).toString = function () {
    return '@org.koin.core.module.KoinApplicationDslMarker(' + ')';
  };
  function KoinDslMarker() {
  }
  protoOf(KoinDslMarker).equals = function (other) {
    if (!(other instanceof KoinDslMarker))
      return false;
    other instanceof KoinDslMarker || THROW_CCE();
    return true;
  };
  protoOf(KoinDslMarker).hashCode = function () {
    return 0;
  };
  protoOf(KoinDslMarker).toString = function () {
    return '@org.koin.core.module.KoinDslMarker(' + ')';
  };
  function Module(_createdAtStart) {
    _createdAtStart = _createdAtStart === VOID ? false : _createdAtStart;
    this._createdAtStart_1 = _createdAtStart;
    this.id_1 = generateId(KoinPlatformTools_getInstance());
    this.eagerInstances_1 = LinkedHashSet_init_$Create$();
    this.mappings_1 = LinkedHashMap_init_$Create$();
    this.scopes_1 = LinkedHashSet_init_$Create$();
    var tmp = this;
    // Inline function 'kotlin.collections.mutableListOf' call
    tmp.includedModules_1 = ArrayList_init_$Create$();
  }
  protoOf(Module).get__createdAtStart_5di9ug_k$ = function () {
    return this._createdAtStart_1;
  };
  protoOf(Module).get_id_kntnx8_k$ = function () {
    return this.id_1;
  };
  protoOf(Module).set_eagerInstances_a2whaa_k$ = function (_set____db54di) {
    this.eagerInstances_1 = _set____db54di;
  };
  protoOf(Module).get_eagerInstances_3ljm7j_k$ = function () {
    return this.eagerInstances_1;
  };
  protoOf(Module).get_mappings_sl63f6_k$ = function () {
    return this.mappings_1;
  };
  protoOf(Module).get_isLoaded_w81k7s_k$ = function () {
    // Inline function 'kotlin.collections.isNotEmpty' call
    return !this.mappings_1.isEmpty_y1axqb_k$();
  };
  protoOf(Module).get_scopes_jebiqw_k$ = function () {
    return this.scopes_1;
  };
  protoOf(Module).get_includedModules_c46mo2_k$ = function () {
    return this.includedModules_1;
  };
  protoOf(Module).includes_gqhc2p_k$ = function (module_0) {
    addAll(this.includedModules_1, module_0);
  };
  protoOf(Module).includes_dnzn6p_k$ = function (module_0) {
    this.includedModules_1.addAll_4lagoh_k$(module_0);
  };
  protoOf(Module).scope_mugu2t_k$ = function (qualifier, scopeSet) {
    // Inline function 'kotlin.apply' call
    scopeSet(new ScopeDSL(qualifier, this));
    this.scopes_1.add_utx5q5_k$(qualifier);
  };
  protoOf(Module).indexPrimaryType_bfm8x4_k$ = function (instanceFactory) {
    var def = instanceFactory.get_beanDefinition_b177zg_k$();
    var tmp0 = def.get_primaryType_gbcb1_k$();
    var tmp2 = def.get_qualifier_c4gvsv_k$();
    // Inline function 'org.koin.core.definition.indexKey' call
    var scopeQualifier = def.get_scopeQualifier_eby6kf_k$();
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    this_0.append_22ad7x_k$(getFullName(tmp0));
    this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(58));
    var tmp1_elvis_lhs = tmp2 == null ? null : tmp2.get_value_j01efc_k$();
    this_0.append_22ad7x_k$(tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs);
    this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(58));
    this_0.append_t8pm91_k$(scopeQualifier);
    var mapping = this_0.toString();
    this.saveMapping_wguhpg_k$(mapping, instanceFactory);
  };
  protoOf(Module).indexSecondaryTypes_p1wbvf_k$ = function (instanceFactory) {
    var def = instanceFactory.get_beanDefinition_b177zg_k$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = def.get_secondaryTypes_du752m_k$().iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      var tmp2 = def.get_qualifier_c4gvsv_k$();
      // Inline function 'org.koin.core.definition.indexKey' call
      var scopeQualifier = def.get_scopeQualifier_eby6kf_k$();
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder_init_$Create$();
      this_0.append_22ad7x_k$(getFullName(element));
      this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(58));
      var tmp1_elvis_lhs = tmp2 == null ? null : tmp2.get_value_j01efc_k$();
      this_0.append_22ad7x_k$(tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs);
      this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(58));
      this_0.append_t8pm91_k$(scopeQualifier);
      var mapping = this_0.toString();
      this.saveMapping_wguhpg_k$(mapping, instanceFactory);
    }
  };
  protoOf(Module).prepareForCreationAtStart_txiz47_k$ = function (instanceFactory) {
    this.eagerInstances_1.add_utx5q5_k$(instanceFactory);
  };
  protoOf(Module).saveMapping_wguhpg_k$ = function (mapping, factory) {
    // Inline function 'kotlin.collections.set' call
    this.mappings_1.put_4fpzoq_k$(mapping, factory);
  };
  protoOf(Module).plus_gnzej2_k$ = function (module_0) {
    return listOf_0([this, module_0]);
  };
  protoOf(Module).plus_rx3zjg_k$ = function (modules) {
    return plus(listOf(this), modules);
  };
  protoOf(Module).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Module))
      return false;
    return this.id_1 === other.id_1;
  };
  protoOf(Module).hashCode = function () {
    return getStringHashCode(this.id_1);
  };
  function flatten(modules) {
    // Inline function 'kotlin.collections.linkedSetOf' call
    var flatten = LinkedHashSet_init_$Create$();
    var stack = ArrayDeque_init_$Create$(asReversed(modules));
    $l$loop_0: while (true) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!!stack.isEmpty_y1axqb_k$()) {
        break $l$loop_0;
      }
      var current = stack.removeLast_i5wx8a_k$();
      if (!flatten.add_utx5q5_k$(current)) {
        continue $l$loop_0;
      }
      var _iterator__ex2g4s = current.includedModules_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var module_0 = _iterator__ex2g4s.next_20eer_k$();
        if (!flatten.contains_aljjnj_k$(module_0)) {
          // Inline function 'kotlin.collections.plusAssign' call
          stack.add_utx5q5_k$(module_0);
        }
      }
    }
    return flatten;
  }
  function overrideError(factory, mapping) {
    throw new DefinitionOverrideException('Already existing definition for ' + factory.get_beanDefinition_b177zg_k$().toString() + ' at ' + mapping);
  }
  var KoinOption_VIEWMODEL_SCOPE_FACTORY_instance;
  function values_1() {
    return [KoinOption_VIEWMODEL_SCOPE_FACTORY_getInstance()];
  }
  function valueOf_1(value) {
    if (value === 'VIEWMODEL_SCOPE_FACTORY')
      return KoinOption_VIEWMODEL_SCOPE_FACTORY_getInstance();
    else {
      KoinOption_initEntries();
      THROW_IAE('No enum constant value.');
    }
  }
  function get_entries_1() {
    if ($ENTRIES_1 == null)
      $ENTRIES_1 = enumEntries(values_1());
    return $ENTRIES_1;
  }
  var KoinOption_entriesInitialized;
  function KoinOption_initEntries() {
    if (KoinOption_entriesInitialized)
      return Unit_getInstance();
    KoinOption_entriesInitialized = true;
    KoinOption_VIEWMODEL_SCOPE_FACTORY_instance = new KoinOption('VIEWMODEL_SCOPE_FACTORY', 0);
  }
  var $ENTRIES_1;
  function KoinOption(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function KoinOption_VIEWMODEL_SCOPE_FACTORY_getInstance() {
    KoinOption_initEntries();
    return KoinOption_VIEWMODEL_SCOPE_FACTORY_instance;
  }
  function getFirstValue($this, clazz) {
    var tmp0 = $this._values_1;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        if (clazz.isInstance_6tn68w_k$(element)) {
          tmp$ret$1 = element;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    var tmp = tmp$ret$1;
    return (tmp == null ? true : !(tmp == null)) ? tmp : null;
  }
  function getIndexedValue($this, clazz) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = $this._values_1.get_c1px32_k$($this.index_1);
    var tmp;
    if (clazz.isInstance_6tn68w_k$(this_0)) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    var tmp_0 = tmp;
    var currentValue = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : null;
    if (!(currentValue == null)) {
      $this.increaseIndex_j4oct7_k$();
    }
    return currentValue;
  }
  function ParametersHolder(_values, useIndexedValues) {
    var tmp;
    if (_values === VOID) {
      // Inline function 'kotlin.collections.mutableListOf' call
      tmp = ArrayList_init_$Create$();
    } else {
      tmp = _values;
    }
    _values = tmp;
    useIndexedValues = useIndexedValues === VOID ? null : useIndexedValues;
    this._values_1 = _values;
    this.useIndexedValues_1 = useIndexedValues;
    this.index_1 = 0;
  }
  protoOf(ParametersHolder).get__values_ws9qab_k$ = function () {
    return this._values_1;
  };
  protoOf(ParametersHolder).get_useIndexedValues_yl18nf_k$ = function () {
    return this.useIndexedValues_1;
  };
  protoOf(ParametersHolder).get_values_ksazhn_k$ = function () {
    return this._values_1;
  };
  protoOf(ParametersHolder).elementAt_me7q97_k$ = function (i, clazz) {
    var tmp;
    if (i < this._values_1.get_size_woubt6_k$()) {
      var tmp_0 = this._values_1.get_c1px32_k$(i);
      tmp = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : THROW_CCE();
    } else {
      throw new NoParameterFoundException("Can't get injected parameter #" + i + ' from ' + this.toString() + " for type '" + getFullName(clazz) + "'");
    }
    return tmp;
  };
  protoOf(ParametersHolder).set_index_69f5xp_k$ = function (_set____db54di) {
    this.index_1 = _set____db54di;
  };
  protoOf(ParametersHolder).get_index_it478p_k$ = function () {
    return this.index_1;
  };
  protoOf(ParametersHolder).get_aw1de_k$ = function (i) {
    var tmp = this._values_1.get_c1px32_k$(i);
    return (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
  };
  protoOf(ParametersHolder).set_nxz5n_k$ = function (i, t) {
    this._values_1.set_82063s_k$(i, !(t == null) ? t : THROW_CCE());
  };
  protoOf(ParametersHolder).size_23och_k$ = function () {
    return this._values_1.get_size_woubt6_k$();
  };
  protoOf(ParametersHolder).isEmpty_y1axqb_k$ = function () {
    return this._values_1.isEmpty_y1axqb_k$();
  };
  protoOf(ParametersHolder).isNotEmpty_cjxbwk_k$ = function () {
    // Inline function 'kotlin.collections.isNotEmpty' call
    return !this._values_1.isEmpty_y1axqb_k$();
  };
  protoOf(ParametersHolder).insert_qzsvdt_k$ = function (index, value) {
    this._values_1.add_dl6gt3_k$(index, value);
    return this;
  };
  protoOf(ParametersHolder).add_ylbznn_k$ = function (value) {
    this._values_1.add_utx5q5_k$(value);
    return this;
  };
  protoOf(ParametersHolder).getOrNull_7uxaxe_k$ = function (clazz) {
    var tmp;
    if (this._values_1.isEmpty_y1axqb_k$()) {
      tmp = null;
    } else {
      var tmp_0;
      switch (this.useIndexedValues_1) {
        case null:
          var tmp1_elvis_lhs = getIndexedValue(this, clazz);
          tmp_0 = tmp1_elvis_lhs == null ? getFirstValue(this, clazz) : tmp1_elvis_lhs;
          break;
        case true:
          tmp_0 = getIndexedValue(this, clazz);
          break;
        default:
          tmp_0 = getFirstValue(this, clazz);
          break;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(ParametersHolder).increaseIndex_j4oct7_k$ = function () {
    if (this.index_1 < get_lastIndex(this._values_1)) {
      this.index_1 = this.index_1 + 1 | 0;
    }
  };
  protoOf(ParametersHolder).toString = function () {
    return 'DefinitionParameters' + toString(toList_0(this._values_1));
  };
  protoOf(ParametersHolder).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof ParametersHolder))
      return false;
    return equals(this.get_values_ksazhn_k$(), other.get_values_ksazhn_k$()) && this.useIndexedValues_1 == other.useIndexedValues_1;
  };
  protoOf(ParametersHolder).hashCode = function () {
    var tmp = imul(31, hashCode(this.get_values_ksazhn_k$()));
    var tmp0_safe_receiver = this.useIndexedValues_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getBooleanHashCode(tmp0_safe_receiver);
    return tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
  };
  function emptyParametersHolder() {
    return new ParametersHolder();
  }
  function Qualifier() {
  }
  function _q(name) {
    return new StringQualifier(name);
  }
  function StringQualifier(value) {
    this.value_1 = value;
  }
  protoOf(StringQualifier).get_value_j01efc_k$ = function () {
    return this.value_1;
  };
  protoOf(StringQualifier).toString = function () {
    return this.value_1;
  };
  protoOf(StringQualifier).component1_7eebsc_k$ = function () {
    return this.value_1;
  };
  protoOf(StringQualifier).copy_a35qlh_k$ = function (value) {
    return new StringQualifier(value);
  };
  protoOf(StringQualifier).copy$default_mrados_k$ = function (value, $super) {
    value = value === VOID ? this.value_1 : value;
    return $super === VOID ? this.copy_a35qlh_k$(value) : $super.copy_a35qlh_k$.call(this, value);
  };
  protoOf(StringQualifier).hashCode = function () {
    return getStringHashCode(this.value_1);
  };
  protoOf(StringQualifier).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof StringQualifier))
      return false;
    var tmp0_other_with_cast = other instanceof StringQualifier ? other : THROW_CCE();
    if (!(this.value_1 === tmp0_other_with_cast.value_1))
      return false;
    return true;
  };
  function TypeQualifier(type) {
    this.type_1 = type;
    this.value_1 = getFullName(this.type_1);
  }
  protoOf(TypeQualifier).get_type_wovaf7_k$ = function () {
    return this.type_1;
  };
  protoOf(TypeQualifier).get_value_j01efc_k$ = function () {
    return this.value_1;
  };
  protoOf(TypeQualifier).toString = function () {
    return this.value_1;
  };
  protoOf(TypeQualifier).equals = function (other) {
    if (this === other)
      return true;
    if (other == null || !getKClassFromExpression(this).equals(getKClassFromExpression(other)))
      return false;
    if (!(other instanceof TypeQualifier))
      THROW_CCE();
    if (!(this.value_1 === other.value_1))
      return false;
    return true;
  };
  protoOf(TypeQualifier).hashCode = function () {
    return getStringHashCode(this.value_1);
  };
  function _get__instances__1pxuuk($this) {
    return $this._instances_1;
  }
  function _get_eagerInstances__e0lc9n($this) {
    return $this.eagerInstances_1;
  }
  function addAllEagerInstances($this, module_0) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = module_0.get_eagerInstances_3ljm7j_k$().iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      var tmp0 = $this.eagerInstances_1;
      // Inline function 'kotlin.collections.set' call
      var key = element.get_beanDefinition_b177zg_k$().hashCode();
      tmp0.put_4fpzoq_k$(key, element);
    }
  }
  function loadModule($this, module_0, allowOverride) {
    // Inline function 'kotlin.collections.forEach' call
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s = module_0.get_mappings_sl63f6_k$().get_entries_p20ztl_k$().iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      // Inline function 'kotlin.collections.component1' call
      var mapping = element.get_key_18j28a_k$();
      // Inline function 'kotlin.collections.component2' call
      var factory = element.get_value_j01efc_k$();
      $this.saveMapping$default_974k59_k$(allowOverride, mapping, factory);
    }
  }
  function createEagerInstances($this, instances) {
    var defaultContext = new ResolutionContext($this._koin_1.get_logger_g9gejd_k$(), $this._koin_1.get_scopeRegistry_7zu3y0_k$().get_rootScope_60k1zr_k$(), getKClass(NoClass));
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = instances.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      element.get_at8kkk_k$(defaultContext);
    }
  }
  function unloadModule($this, module_0) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = module_0.get_mappings_sl63f6_k$().get_keys_wop4xp_k$().iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      var tmp0_safe_receiver = $this._instances_1.get_wei43m_k$(element);
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.dropAll_wm06si_k$();
      }
      $this._instances_1.remove_gppy8k_k$(element);
    }
  }
  function InstanceRegistry(_koin) {
    this._koin_1 = _koin;
    this._instances_1 = KoinPlatformTools_getInstance().safeHashMap_vw883b_k$();
    this.eagerInstances_1 = KoinPlatformTools_getInstance().safeHashMap_vw883b_k$();
  }
  protoOf(InstanceRegistry).get__koin_inkklb_k$ = function () {
    return this._koin_1;
  };
  protoOf(InstanceRegistry).get_instances_8zuh1x_k$ = function () {
    return this._instances_1;
  };
  protoOf(InstanceRegistry).loadModules_ti383p_k$ = function (modules, allowOverride) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = modules.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      loadModule(this, element, allowOverride);
      addAllEagerInstances(this, element);
    }
  };
  protoOf(InstanceRegistry).createAllEagerInstances_rtby46_k$ = function () {
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = this.eagerInstances_1.get_values_ksazhn_k$();
    var tmp$ret$0 = copyToArray(this_0);
    var instances = arrayListOf(tmp$ret$0.slice());
    this.eagerInstances_1.clear_j9egeb_k$();
    createEagerInstances(this, instances);
  };
  protoOf(InstanceRegistry).saveMapping_8myqyh_k$ = function (allowOverride, mapping, factory, logWarning) {
    if (this._instances_1.get_wei43m_k$(mapping) == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      if (!allowOverride) {
        overrideError(factory, mapping);
      } else if (logWarning) {
        this._koin_1.get_logger_g9gejd_k$().warn_mz9voc_k$("(+) override index '" + mapping + "' -> '" + factory.get_beanDefinition_b177zg_k$().toString() + "'");
        var tmp0 = this.eagerInstances_1.get_values_ksazhn_k$();
        var tmp$ret$1;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
          while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
            var element = _iterator__ex2g4s.next_20eer_k$();
            if (element.get_beanDefinition_b177zg_k$().equals(factory.get_beanDefinition_b177zg_k$())) {
              tmp$ret$1 = element;
              break $l$block;
            }
          }
          tmp$ret$1 = null;
        }
        var existingFactory = tmp$ret$1;
        if (!(existingFactory == null)) {
          this.eagerInstances_1.remove_gppy8k_k$(factory.get_beanDefinition_b177zg_k$().hashCode());
        }
      }
    }
    this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$("(+) index '" + mapping + "' -> '" + factory.get_beanDefinition_b177zg_k$().toString() + "'");
    // Inline function 'kotlin.collections.set' call
    this._instances_1.put_4fpzoq_k$(mapping, factory);
  };
  protoOf(InstanceRegistry).saveMapping$default_974k59_k$ = function (allowOverride, mapping, factory, logWarning, $super) {
    logWarning = logWarning === VOID ? true : logWarning;
    var tmp;
    if ($super === VOID) {
      this.saveMapping_8myqyh_k$(allowOverride, mapping, factory, logWarning);
      tmp = Unit_getInstance();
    } else {
      tmp = $super.saveMapping_8myqyh_k$.call(this, allowOverride, mapping, factory, logWarning);
    }
    return tmp;
  };
  protoOf(InstanceRegistry).resolveDefinition_labx91_k$ = function (clazz, qualifier, scopeQualifier) {
    // Inline function 'org.koin.core.definition.indexKey' call
    // Inline function 'kotlin.text.buildString' call
    // Inline function 'kotlin.apply' call
    var this_0 = StringBuilder_init_$Create$();
    this_0.append_22ad7x_k$(getFullName(clazz));
    this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(58));
    var tmp1_elvis_lhs = qualifier == null ? null : qualifier.get_value_j01efc_k$();
    this_0.append_22ad7x_k$(tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs);
    this_0.append_am5a4z_k$(_Char___init__impl__6a9atx(58));
    this_0.append_t8pm91_k$(scopeQualifier);
    var indexKey = this_0.toString();
    return this._instances_1.get_wei43m_k$(indexKey);
  };
  protoOf(InstanceRegistry).resolveScopeArchetypeInstance_dazdxk_k$ = function (qualifier, klass, context) {
    var tmp0_safe_receiver = context.get_scope_iyfcq3_k$().get_scopeArchetype_7cuyla_k$();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      context.set_scopeArchetype_x9fj76_k$(tmp0_safe_receiver);
      tmp = this.resolveInstance_pi5lm9_k$(qualifier, klass, tmp0_safe_receiver, context);
    }
    return tmp;
  };
  protoOf(InstanceRegistry).resolveInstance_pi5lm9_k$ = function (qualifier, clazz, scopeQualifier, instanceContext) {
    var tmp0_safe_receiver = this.resolveDefinition_labx91_k$(clazz, qualifier, scopeQualifier);
    var tmp = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_at8kkk_k$(instanceContext);
    return (tmp == null ? true : !(tmp == null)) ? tmp : null;
  };
  protoOf(InstanceRegistry).dropScopeInstances_gitdju_k$ = function (scope) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = this._instances_1.get_values_ksazhn_k$();
    var factories = copyToArray(this_0);
    // Inline function 'kotlin.collections.filterIsInstance' call
    // Inline function 'kotlin.collections.filterIsInstanceTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = 0;
    var last = factories.length;
    while (inductionVariable < last) {
      var element = factories[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (element instanceof ScopedInstanceFactory) {
        destination.add_utx5q5_k$(element);
      }
    }
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = destination.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element_0 = _iterator__ex2g4s.next_20eer_k$();
      element_0.drop_kiuzvc_k$(scope);
    }
  };
  protoOf(InstanceRegistry).close_w9j6zn_k$ = function () {
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = this._instances_1.get_values_ksazhn_k$();
    var factories = copyToArray(this_0);
    // Inline function 'kotlin.collections.forEach' call
    var inductionVariable = 0;
    var last = factories.length;
    while (inductionVariable < last) {
      var element = factories[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      element.dropAll_wm06si_k$();
    }
    this._instances_1.clear_j9egeb_k$();
  };
  protoOf(InstanceRegistry).getAll_jbyq32_k$ = function (clazz, instanceContext) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = this._instances_1.get_values_ksazhn_k$();
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      if (equals(element.get_beanDefinition_b177zg_k$().get_scopeQualifier_eby6kf_k$(), instanceContext.get_scope_iyfcq3_k$().get_scopeQualifier_eby6kf_k$()) && (element.get_beanDefinition_b177zg_k$().get_primaryType_gbcb1_k$().equals(clazz) || element.get_beanDefinition_b177zg_k$().get_secondaryTypes_du752m_k$().contains_aljjnj_k$(clazz))) {
        destination.add_utx5q5_k$(element);
      }
    }
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0_0 = distinct(destination);
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_0 = ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_0 = tmp0_0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s_0.hasNext_bitz1p_k$()) {
      var element_0 = _iterator__ex2g4s_0.next_20eer_k$();
      var tmp = element_0.get_at8kkk_k$(instanceContext);
      var tmp0_safe_receiver = (tmp == null ? true : !(tmp == null)) ? tmp : null;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination_0.add_utx5q5_k$(tmp0_safe_receiver);
      }
    }
    return destination_0;
  };
  protoOf(InstanceRegistry).unloadModules_vtlbs7_k$ = function (modules) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = modules.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      unloadModule(this, element);
    }
  };
  protoOf(InstanceRegistry).size_23och_k$ = function () {
    return this._instances_1.get_size_woubt6_k$();
  };
  function _get_options__xuq71v($this) {
    return $this.options_1;
  }
  function OptionRegistry() {
    var tmp = this;
    // Inline function 'kotlin.collections.hashMapOf' call
    tmp.options_1 = HashMap_init_$Create$();
  }
  protoOf(OptionRegistry).setValues_hlit6j_k$ = function (values) {
    this.options_1.putAll_wgg6cj_k$(values);
  };
  protoOf(OptionRegistry).getOrNull_6tt4n1_k$ = function (op) {
    var tmp = this.options_1.get_wei43m_k$(op);
    return (tmp == null ? true : !(tmp == null)) ? tmp : null;
  };
  protoOf(OptionRegistry).getOrDefault_c3no2k_k$ = function (op, default_0) {
    var tmp = this.getOrNull_6tt4n1_k$(op);
    var tmp0_elvis_lhs = (tmp == null ? true : !(tmp == null)) ? tmp : null;
    return tmp0_elvis_lhs == null ? default_0 : tmp0_elvis_lhs;
  };
  function _get__values__6yksts($this) {
    return $this._values_1;
  }
  function PropertyRegistry(_koin) {
    this._koin_1 = _koin;
    this._values_1 = KoinPlatformTools_getInstance().safeHashMap_vw883b_k$();
  }
  protoOf(PropertyRegistry).get__koin_y6qn0a_k$ = function () {
    return this._koin_1;
  };
  protoOf(PropertyRegistry).saveProperties_qx721n_k$ = function (properties) {
    this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$('load ' + properties.get_size_woubt6_k$() + ' properties');
    this._values_1.putAll_wgg6cj_k$(properties);
  };
  protoOf(PropertyRegistry).saveProperty_qwjh80_k$ = function (key, value) {
    // Inline function 'kotlin.collections.set' call
    this._values_1.put_4fpzoq_k$(key, value);
  };
  protoOf(PropertyRegistry).deleteProperty_94w4qe_k$ = function (key) {
    this._values_1.remove_gppy8k_k$(key);
  };
  protoOf(PropertyRegistry).getProperty_queixn_k$ = function (key) {
    var tmp = this._values_1.get_wei43m_k$(key);
    return (tmp == null ? true : !(tmp == null)) ? tmp : null;
  };
  protoOf(PropertyRegistry).close_yn9xrc_k$ = function () {
    this._values_1.clear_j9egeb_k$();
  };
  function _get_ROOT_SCOPE_ID__69ax66($this) {
    return $this.ROOT_SCOPE_ID_1;
  }
  function _get__koin__kul7yv($this) {
    return $this._koin_1;
  }
  function _get__scopeDefinitions__3phb96($this) {
    return $this._scopeDefinitions_1;
  }
  function _get__scopes__yy5frn($this) {
    return $this._scopes_1;
  }
  function closeAllScopes($this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = $this._scopes_1.get_values_ksazhn_k$();
    // Inline function 'kotlin.collections.forEach' call
    var indexedObject = copyToArray(this_0);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var element = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      element.close_yn9xrc_k$();
    }
  }
  function loadModule_0($this, module_0) {
    $this._scopeDefinitions_1.addAll_4lagoh_k$(module_0.get_scopes_jebiqw_k$());
  }
  function Companion_1() {
    Companion_instance_1 = this;
    this.ROOT_SCOPE_ID_1 = '_root_';
    this.rootScopeQualifier_1 = _q('_root_');
  }
  protoOf(Companion_1).get_rootScopeQualifier_ohxkho_k$ = function () {
    return this.rootScopeQualifier_1;
  };
  var Companion_instance_1;
  function Companion_getInstance_2() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function ScopeRegistry(_koin) {
    Companion_getInstance_2();
    this._koin_1 = _koin;
    this._scopeDefinitions_1 = KoinPlatformTools_getInstance().safeSet_3nxu5a_k$();
    this._scopes_1 = KoinPlatformTools_getInstance().safeHashMap_vw883b_k$();
    this.rootScope_1 = new Scope(Companion_getInstance_2().rootScopeQualifier_1, '_root_', true, VOID, this._koin_1);
    this._scopeDefinitions_1.add_utx5q5_k$(this.rootScope_1.get_scopeQualifier_eby6kf_k$());
    var tmp0 = this._scopes_1;
    var tmp2 = this.rootScope_1.get_id_kntnx8_k$();
    // Inline function 'kotlin.collections.set' call
    var value = this.rootScope_1;
    tmp0.put_4fpzoq_k$(tmp2, value);
  }
  protoOf(ScopeRegistry).get_scopeDefinitions_dqva97_k$ = function () {
    return this._scopeDefinitions_1;
  };
  protoOf(ScopeRegistry).get_rootScope_60k1zr_k$ = function () {
    return this.rootScope_1;
  };
  protoOf(ScopeRegistry).getScopeOrNull_jhw04p_k$ = function (scopeId) {
    return this._scopes_1.get_wei43m_k$(scopeId);
  };
  protoOf(ScopeRegistry).createScope_e0n62g_k$ = function (scopeId, qualifier, source, scopeArchetype) {
    this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$("| (+) Scope - id:'" + scopeId + "' q:'" + toString(qualifier) + "'");
    if (!this._scopeDefinitions_1.contains_aljjnj_k$(qualifier)) {
      this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$("| Scope '" + toString(qualifier) + "' not defined. Creating it ...");
      this._scopeDefinitions_1.add_utx5q5_k$(qualifier);
    }
    // Inline function 'kotlin.collections.contains' call
    // Inline function 'kotlin.collections.containsKey' call
    var this_0 = this._scopes_1;
    if ((isInterface(this_0, KtMap) ? this_0 : THROW_CCE()).containsKey_aw81wo_k$(scopeId)) {
      throw new ScopeAlreadyCreatedException("Scope with id '" + scopeId + "' is already created");
    }
    var tmp0__koin = this._koin_1;
    var scope = new Scope(qualifier, scopeId, VOID, scopeArchetype, tmp0__koin);
    if (source == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$("|- Scope source set id:'" + scopeId + "' -> " + toString_0(source));
      scope.set_sourceValue_gsr9g6_k$(source);
    }
    scope.linkTo_7k79z5_k$([this.rootScope_1]);
    // Inline function 'kotlin.collections.set' call
    this._scopes_1.put_4fpzoq_k$(scopeId, scope);
    return scope;
  };
  protoOf(ScopeRegistry).createScope$default_37wv7p_k$ = function (scopeId, qualifier, source, scopeArchetype, $super) {
    source = source === VOID ? null : source;
    scopeArchetype = scopeArchetype === VOID ? null : scopeArchetype;
    return $super === VOID ? this.createScope_e0n62g_k$(scopeId, qualifier, source, scopeArchetype) : $super.createScope_e0n62g_k$.call(this, scopeId, qualifier, source, scopeArchetype);
  };
  protoOf(ScopeRegistry).deleteScope_bx616i_k$ = function (scopeId) {
    var tmp0_safe_receiver = this._scopes_1.get_wei43m_k$(scopeId);
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      this.deleteScope_7pq4hi_k$(tmp0_safe_receiver);
    }
  };
  protoOf(ScopeRegistry).deleteScope_7pq4hi_k$ = function (scope) {
    this._koin_1.get_instanceRegistry_jmeu6d_k$().dropScopeInstances_gitdju_k$(scope);
    this._scopes_1.remove_gppy8k_k$(scope.get_id_kntnx8_k$());
  };
  protoOf(ScopeRegistry).close_w9j6zn_k$ = function () {
    closeAllScopes(this);
    this._scopes_1.clear_j9egeb_k$();
    this._scopeDefinitions_1.clear_j9egeb_k$();
  };
  protoOf(ScopeRegistry).loadScopes_dez92v_k$ = function (modules) {
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = modules.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      loadModule_0(this, element);
    }
  };
  function _get__koin__kul7yv_0($this) {
    return $this._koin_1;
  }
  function resolveFromContextOrNull($this, scope, instanceContext, lookupParent) {
    // Inline function 'org.koin.core.resolution.CoreResolver.resolveFromInjectedParameters' call
    var tmp;
    if (instanceContext.get_parameters_cl4rkd_k$() == null || instanceContext.get_parameters_cl4rkd_k$().isEmpty_y1axqb_k$()) {
      tmp = null;
    } else {
      instanceContext.get_logger_g9gejd_k$().debug_fck32h_k$('|- ? ' + instanceContext.get_debugTag_mqsm40_k$() + ' look in injected parameters');
      tmp = instanceContext.get_parameters_cl4rkd_k$().getOrNull_7uxaxe_k$(instanceContext.get_clazz_ips3zj_k$());
    }
    var tmp0_elvis_lhs = tmp;
    var tmp1_elvis_lhs = tmp0_elvis_lhs == null ? resolveFromRegistry($this, scope, instanceContext) : tmp0_elvis_lhs;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'org.koin.core.resolution.CoreResolver.resolveFromStackedParameters' call
      var tmp0_safe_receiver = scope.get_parameterStack_4kzna5_k$();
      var current = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_26vq_k$();
      var tmp_1;
      // Inline function 'kotlin.collections.isNullOrEmpty' call
      if (current == null || current.isEmpty_y1axqb_k$()) {
        tmp_1 = null;
      } else {
        instanceContext.get_logger_g9gejd_k$().debug_fck32h_k$('|- ? ' + instanceContext.get_debugTag_mqsm40_k$() + ' look in stack parameters');
        var parameters = current.firstOrNull_j0zfvq_k$();
        tmp_1 = parameters == null ? null : parameters.getOrNull_7uxaxe_k$(instanceContext.get_clazz_ips3zj_k$());
      }
      tmp_0 = tmp_1;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var tmp2_elvis_lhs = tmp_0;
    var tmp_2;
    if (tmp2_elvis_lhs == null) {
      var tmp$ret$3;
      $l$block: {
        // Inline function 'org.koin.core.resolution.CoreResolver.resolveFromScopeSource' call
        if (scope.get_isRoot_ew5h6d_k$() || scope.get_sourceValue_cciw19_k$() == null || !(instanceContext.get_clazz_ips3zj_k$().isInstance_6tn68w_k$(scope.get_sourceValue_cciw19_k$()) && instanceContext.get_qualifier_c4gvsv_k$() == null)) {
          tmp$ret$3 = null;
          break $l$block;
        }
        instanceContext.get_logger_g9gejd_k$().debug_fck32h_k$('|- ? ' + instanceContext.get_debugTag_mqsm40_k$() + ' look at scope source');
        var tmp_3;
        if (instanceContext.get_clazz_ips3zj_k$().isInstance_6tn68w_k$(scope.get_sourceValue_cciw19_k$())) {
          var tmp_4 = scope.get_sourceValue_cciw19_k$();
          tmp_3 = (tmp_4 == null ? true : !(tmp_4 == null)) ? tmp_4 : null;
        } else {
          tmp_3 = null;
        }
        tmp$ret$3 = tmp_3;
      }
      tmp_2 = tmp$ret$3;
    } else {
      tmp_2 = tmp2_elvis_lhs;
    }
    var tmp3_elvis_lhs = tmp_2;
    var tmp_5;
    if (tmp3_elvis_lhs == null) {
      var tmp$ret$4;
      $l$block_0: {
        // Inline function 'org.koin.core.resolution.CoreResolver.resolveFromScopeArchetype' call
        var tmp_6;
        if (scope.get_isRoot_ew5h6d_k$()) {
          tmp_6 = true;
        } else {
          var tmp_7 = scope.get_scopeQualifier_eby6kf_k$();
          tmp_6 = !(tmp_7 instanceof TypeQualifier);
        }
        if (tmp_6) {
          tmp$ret$4 = null;
          break $l$block_0;
        }
        instanceContext.get_logger_g9gejd_k$().debug_fck32h_k$('|- ? ' + instanceContext.get_debugTag_mqsm40_k$() + ' look at scope archetype');
        tmp$ret$4 = $this._koin_1.get_instanceRegistry_jmeu6d_k$().resolveScopeArchetypeInstance_dazdxk_k$(instanceContext.get_qualifier_c4gvsv_k$(), instanceContext.get_clazz_ips3zj_k$(), instanceContext);
      }
      tmp_5 = tmp$ret$4;
    } else {
      tmp_5 = tmp3_elvis_lhs;
    }
    var tmp4_elvis_lhs = tmp_5;
    var tmp_8;
    if (tmp4_elvis_lhs == null) {
      var tmp_9;
      if (lookupParent) {
        tmp_9 = resolveFromParentScopes($this, scope, instanceContext);
      } else {
        tmp_9 = null == null ? resolveInExtensions($this, scope, instanceContext) : null;
      }
      tmp_8 = tmp_9;
    } else {
      tmp_8 = tmp4_elvis_lhs;
    }
    return tmp_8;
  }
  function resolveFromContextOrNull$default($this, scope, instanceContext, lookupParent, $super) {
    lookupParent = lookupParent === VOID ? true : lookupParent;
    return resolveFromContextOrNull($this, scope, instanceContext, lookupParent);
  }
  function resolveFromRegistry($this, scope, ctx) {
    return $this._koin_1.get_instanceRegistry_jmeu6d_k$().resolveInstance_pi5lm9_k$(ctx.get_qualifier_c4gvsv_k$(), ctx.get_clazz_ips3zj_k$(), scope.get_scopeQualifier_eby6kf_k$(), ctx);
  }
  function resolveFromInjectedParameters($this, ctx) {
    var tmp;
    if (ctx.get_parameters_cl4rkd_k$() == null || ctx.get_parameters_cl4rkd_k$().isEmpty_y1axqb_k$()) {
      tmp = null;
    } else {
      ctx.get_logger_g9gejd_k$().debug_fck32h_k$('|- ? ' + ctx.get_debugTag_mqsm40_k$() + ' look in injected parameters');
      tmp = ctx.get_parameters_cl4rkd_k$().getOrNull_7uxaxe_k$(ctx.get_clazz_ips3zj_k$());
    }
    return tmp;
  }
  function resolveFromStackedParameters($this, scope, ctx) {
    var tmp0_safe_receiver = scope.get_parameterStack_4kzna5_k$();
    var current = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_26vq_k$();
    var tmp;
    // Inline function 'kotlin.collections.isNullOrEmpty' call
    if (current == null || current.isEmpty_y1axqb_k$()) {
      tmp = null;
    } else {
      ctx.get_logger_g9gejd_k$().debug_fck32h_k$('|- ? ' + ctx.get_debugTag_mqsm40_k$() + ' look in stack parameters');
      var parameters = current.firstOrNull_j0zfvq_k$();
      tmp = parameters == null ? null : parameters.getOrNull_7uxaxe_k$(ctx.get_clazz_ips3zj_k$());
    }
    return tmp;
  }
  function resolveFromScopeSource($this, scope, ctx) {
    if (scope.get_isRoot_ew5h6d_k$() || scope.get_sourceValue_cciw19_k$() == null || !(ctx.get_clazz_ips3zj_k$().isInstance_6tn68w_k$(scope.get_sourceValue_cciw19_k$()) && ctx.get_qualifier_c4gvsv_k$() == null))
      return null;
    ctx.get_logger_g9gejd_k$().debug_fck32h_k$('|- ? ' + ctx.get_debugTag_mqsm40_k$() + ' look at scope source');
    var tmp;
    if (ctx.get_clazz_ips3zj_k$().isInstance_6tn68w_k$(scope.get_sourceValue_cciw19_k$())) {
      var tmp_0 = scope.get_sourceValue_cciw19_k$();
      tmp = (tmp_0 == null ? true : !(tmp_0 == null)) ? tmp_0 : null;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function resolveFromScopeArchetype($this, scope, ctx) {
    var tmp;
    if (scope.get_isRoot_ew5h6d_k$()) {
      tmp = true;
    } else {
      var tmp_0 = scope.get_scopeQualifier_eby6kf_k$();
      tmp = !(tmp_0 instanceof TypeQualifier);
    }
    if (tmp)
      return null;
    ctx.get_logger_g9gejd_k$().debug_fck32h_k$('|- ? ' + ctx.get_debugTag_mqsm40_k$() + ' look at scope archetype');
    return $this._koin_1.get_instanceRegistry_jmeu6d_k$().resolveScopeArchetypeInstance_dazdxk_k$(ctx.get_qualifier_c4gvsv_k$(), ctx.get_clazz_ips3zj_k$(), ctx);
  }
  function resolveFromParentScopes($this, scope, ctx) {
    if (scope.get_isRoot_ew5h6d_k$())
      return null;
    ctx.get_logger_g9gejd_k$().debug_fck32h_k$('|- ? ' + ctx.get_debugTag_mqsm40_k$() + ' look in other scopes');
    return findInOtherScope($this, scope, ctx);
  }
  function findInOtherScope($this, scope, ctx) {
    var parentScope = flatten_0(scope.get_linkedScopes_wvufdw_k$());
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
      var _iterator__ex2g4s = parentScope.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        ctx.get_logger_g9gejd_k$().debug_fck32h_k$('|- ? ' + ctx.get_debugTag_mqsm40_k$() + " look in scope '" + element.get_id_kntnx8_k$() + "'");
        var instanceContext = !element.get_isRoot_ew5h6d_k$() ? ctx.newContextForScope_nj0s84_k$(element) : ctx;
        var result = resolveFromContextOrNull($this, element, instanceContext, false);
        if (!(result == null)) {
          tmp$ret$1 = result;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  }
  function throwNoDefinitionFound($this, ctx) {
    var tmp0_safe_receiver = ctx.get_qualifier_c4gvsv_k$();
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = " and qualifier '" + toString(tmp0_safe_receiver) + "'";
    }
    var tmp1_elvis_lhs = tmp;
    var qualifierString = tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs;
    throw new NoDefinitionFoundException("No definition found for type '" + getFullName(ctx.get_clazz_ips3zj_k$()) + "'" + qualifierString + '. Check your Modules configuration and add missing type and/or qualifier!');
  }
  function resolveInExtensions($this, scope, ctx) {
    var tmp0 = $this.extendedResolution_1;
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.firstNotNullOfOrNull' call
      var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        ctx.get_logger_g9gejd_k$().debug_fck32h_k$("|- ['" + element.get_name_woqyms_k$() + "'] ?");
        var tmp = element.resolve_2pq8k8_k$(scope, ctx);
        var result = (tmp == null ? true : !(tmp == null)) ? tmp : THROW_CCE();
        if (!(result == null)) {
          tmp$ret$1 = result;
          break $l$block;
        }
      }
      tmp$ret$1 = null;
    }
    return tmp$ret$1;
  }
  function CoreResolver(_koin) {
    this._koin_1 = _koin;
    var tmp = this;
    // Inline function 'kotlin.collections.arrayListOf' call
    tmp.extendedResolution_1 = ArrayList_init_$Create$();
  }
  protoOf(CoreResolver).get_extendedResolution_rblux5_k$ = function () {
    return this.extendedResolution_1;
  };
  protoOf(CoreResolver).addResolutionExtension_u4k5a7_k$ = function (resolutionExtension) {
    // Inline function 'kotlin.collections.plusAssign' call
    this.extendedResolution_1.add_utx5q5_k$(resolutionExtension);
  };
  protoOf(CoreResolver).resolveFromContext_kujq0z_k$ = function (scope, instanceContext) {
    var tmp0_elvis_lhs = resolveFromContextOrNull$default(this, scope, instanceContext);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp0_safe_receiver = instanceContext.get_qualifier_c4gvsv_k$();
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_0 = " and qualifier '" + toString(tmp0_safe_receiver) + "'";
      }
      var tmp1_elvis_lhs = tmp_0;
      var qualifierString = tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs;
      throw new NoDefinitionFoundException("No definition found for type '" + getFullName(instanceContext.get_clazz_ips3zj_k$()) + "'" + qualifierString + '. Check your Modules configuration and add missing type and/or qualifier!');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  function ResolutionExtension() {
  }
  function flatten_0(scopes) {
    // Inline function 'kotlin.collections.linkedSetOf' call
    var flatten = LinkedHashSet_init_$Create$();
    var stack = ArrayDeque_init_$Create$(asReversed(scopes));
    $l$loop_0: while (true) {
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!!stack.isEmpty_y1axqb_k$()) {
        break $l$loop_0;
      }
      var current = stack.removeLast_i5wx8a_k$();
      if (!flatten.add_utx5q5_k$(current)) {
        continue $l$loop_0;
      }
      var _iterator__ex2g4s = current.get_linkedScopes_wvufdw_k$().iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var scope = _iterator__ex2g4s.next_20eer_k$();
        if (!flatten.contains_aljjnj_k$(scope)) {
          // Inline function 'kotlin.collections.plusAssign' call
          stack.add_utx5q5_k$(scope);
        }
      }
    }
    return flatten;
  }
  function InstanceResolver() {
  }
  function _get__callbacks__jvmpss($this) {
    return $this._callbacks_1;
  }
  function _set__closed__rya7c6($this, _set____db54di) {
    $this._closed_1 = _set____db54di;
  }
  function _get__closed__hglk9y($this) {
    return $this._closed_1;
  }
  function resolve($this, clazz, qualifier, parameters) {
    var tmp0 = $this._koin_1.get_logger_g9gejd_k$();
    // Inline function 'org.koin.core.logger.Logger.isAt' call
    var lvl = Level_DEBUG_getInstance();
    if (!(tmp0.get_level_ium7h7_k$().compareTo_30rs7w_k$(lvl) <= 0)) {
      return resolveInstance($this, qualifier, clazz, parameters);
    }
    // Inline function 'org.koin.core.scope.Scope.logInstanceRequest' call
    var tmp;
    if (qualifier == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = " with qualifier '" + toString_0(qualifier) + "'";
    }
    var tmp1_elvis_lhs = tmp;
    var qualifierString = tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs;
    var scopeId = $this.isRoot_1 ? '' : " - scope:'" + $this.id_1 + "'";
    $this._koin_1.get_logger_g9gejd_k$().display_r45kqo_k$(Level_DEBUG_getInstance(), "|- '" + getFullName(clazz) + "'" + qualifierString + scopeId + '...');
    // Inline function 'kotlin.time.measureTimedValue' call
    // Inline function 'kotlin.time.measureTimedValue' call
    var mark = Monotonic_getInstance().markNow_ns2ype_k$();
    var result = resolveInstance($this, qualifier, clazz, parameters);
    var result_0 = new TimedValue(result, ValueTimeMark__elapsedNow_impl_eonqvs(mark));
    // Inline function 'org.koin.core.scope.Scope.logInstanceDuration' call
    var duration = result_0.get_duration_6xjj0z_k$();
    $this._koin_1.get_logger_g9gejd_k$().display_r45kqo_k$(Level_DEBUG_getInstance(), "|- '" + getFullName(clazz) + "' in " + get_inMs(duration) + ' ms');
    return result_0.get_value_j01efc_k$();
  }
  function resolve$default($this, clazz, qualifier, parameters, $super) {
    parameters = parameters === VOID ? null : parameters;
    return resolve($this, clazz, qualifier, parameters);
  }
  function logInstanceRequest($this, clazz, qualifier) {
    var tmp;
    if (qualifier == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = " with qualifier '" + toString_0(qualifier) + "'";
    }
    var tmp1_elvis_lhs = tmp;
    var qualifierString = tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs;
    var scopeId = $this.isRoot_1 ? '' : " - scope:'" + $this.id_1 + "'";
    $this._koin_1.get_logger_g9gejd_k$().display_r45kqo_k$(Level_DEBUG_getInstance(), "|- '" + getFullName(clazz) + "'" + qualifierString + scopeId + '...');
  }
  function logInstanceDuration($this, clazz, duration) {
    $this._koin_1.get_logger_g9gejd_k$().display_r45kqo_k$(Level_DEBUG_getInstance(), "|- '" + getFullName(clazz) + "' in " + get_inMs(duration) + ' ms');
  }
  function resolveInstance($this, qualifier, clazz, parameters) {
    // Inline function 'org.koin.core.scope.Scope.checkScopeIsOpen' call
    if ($this._closed_1) {
      throw new ClosedScopeException("Scope '" + $this.id_1 + "' is closed");
    }
    var instanceContext = new ResolutionContext($this._koin_1.get_logger_g9gejd_k$(), $this, clazz, qualifier, parameters);
    return stackParametersCall($this, parameters, instanceContext);
  }
  function checkScopeIsOpen($this) {
    if ($this._closed_1) {
      throw new ClosedScopeException("Scope '" + $this.id_1 + "' is closed");
    }
  }
  function stackParametersCall($this, parameters, instanceContext) {
    if (parameters == null) {
      return resolveFromContext($this, instanceContext);
    }
    var tmp0 = $this._koin_1.get_logger_g9gejd_k$();
    // Inline function 'org.koin.core.logger.Logger.log' call
    var lvl = Level_DEBUG_getInstance();
    // Inline function 'org.koin.core.logger.Logger.isAt' call
    if (tmp0.get_level_ium7h7_k$().compareTo_30rs7w_k$(lvl) <= 0) {
      var tmp$ret$1 = '| >> parameters ' + toString_0(parameters);
      tmp0.display_r45kqo_k$(lvl, tmp$ret$1);
    }
    var stack = onParameterOnStack($this, parameters);
    try {
      return resolveFromContext($this, instanceContext);
    }finally {
      $this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$('| << parameters');
      clearParameterStack($this, stack);
    }
  }
  function onParameterOnStack($this, parameters) {
    var stack = getOrCreateParameterStack($this);
    stack.addFirst_7io6zl_k$(parameters);
    return stack;
  }
  function clearParameterStack($this, stack) {
    stack.removeFirstOrNull_eges3a_k$();
    if (stack.isEmpty_y1axqb_k$()) {
      var tmp0_safe_receiver = $this.parameterStack_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.remove_ldkf9o_k$();
      }
      $this.parameterStack_1 = null;
    }
  }
  function getOrCreateParameterStack($this) {
    var tmp0_safe_receiver = $this.parameterStack_1;
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_26vq_k$();
    var tmp;
    if (tmp1_elvis_lhs == null) {
      // Inline function 'kotlin.let' call
      var it = ArrayDeque_init_$Create$_0();
      $this.parameterStack_1 = new ThreadLocalRef();
      var tmp0_safe_receiver_0 = $this.parameterStack_1;
      if (tmp0_safe_receiver_0 == null)
        null;
      else {
        tmp0_safe_receiver_0.set_bjwkek_k$(it);
      }
      tmp = it;
    } else {
      tmp = tmp1_elvis_lhs;
    }
    return tmp;
  }
  function resolveFromContext($this, instanceContext) {
    return $this._koin_1.get_resolver_xkyg9b_k$().resolveFromContext_kujq0z_k$($this, instanceContext);
  }
  function Scope$close$lambda(this$0) {
    return function () {
      this$0._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$("|- (-) Scope - id:'" + this$0.id_1 + "'");
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = this$0._callbacks_1.iterator_jk1svi_k$();
      while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
        var element = _iterator__ex2g4s.next_20eer_k$();
        element.onScopeClose_19cv3p_k$(this$0);
      }
      this$0._callbacks_1.clear_j9egeb_k$();
      this$0._closed_1 = true;
      this$0.sourceValue_1 = null;
      var tmp0_safe_receiver = this$0.parameterStack_1;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.get_26vq_k$();
      if (tmp1_safe_receiver == null)
        null;
      else {
        tmp1_safe_receiver.clear_j9egeb_k$();
      }
      this$0.parameterStack_1 = null;
      this$0._koin_1.get_scopeRegistry_7zu3y0_k$().deleteScope_7pq4hi_k$(this$0);
      return Unit_getInstance();
    };
  }
  function Scope(scopeQualifier, id, isRoot, scopeArchetype, _koin) {
    isRoot = isRoot === VOID ? false : isRoot;
    scopeArchetype = scopeArchetype === VOID ? null : scopeArchetype;
    this.scopeQualifier_1 = scopeQualifier;
    this.id_1 = id;
    this.isRoot_1 = isRoot;
    this.scopeArchetype_1 = scopeArchetype;
    this._koin_1 = _koin;
    this.linkedScopes_1 = ArrayList_init_$Create$();
    this.sourceValue_1 = null;
    this._callbacks_1 = LinkedHashSet_init_$Create$();
    this.parameterStack_1 = null;
    this._closed_1 = false;
  }
  protoOf(Scope).get_scopeQualifier_eby6kf_k$ = function () {
    return this.scopeQualifier_1;
  };
  protoOf(Scope).get_id_kntnx8_k$ = function () {
    return this.id_1;
  };
  protoOf(Scope).get_isRoot_ew5h6d_k$ = function () {
    return this.isRoot_1;
  };
  protoOf(Scope).get_scopeArchetype_7cuyla_k$ = function () {
    return this.scopeArchetype_1;
  };
  protoOf(Scope).get__koin_y6qn0a_k$ = function () {
    return this._koin_1;
  };
  protoOf(Scope).get_linkedScopes_wvufdw_k$ = function () {
    return this.linkedScopes_1;
  };
  protoOf(Scope).set_sourceValue_gsr9g6_k$ = function (_set____db54di) {
    this.sourceValue_1 = _set____db54di;
  };
  protoOf(Scope).get_sourceValue_cciw19_k$ = function () {
    return this.sourceValue_1;
  };
  protoOf(Scope).get_closed_byjrzp_k$ = function () {
    return this._closed_1;
  };
  protoOf(Scope).isNotClosed_x1h9n9_k$ = function () {
    return !this.get_closed_byjrzp_k$();
  };
  protoOf(Scope).set_parameterStack_ljjt83_k$ = function (_set____db54di) {
    this.parameterStack_1 = _set____db54di;
  };
  protoOf(Scope).get_parameterStack_4kzna5_k$ = function () {
    return this.parameterStack_1;
  };
  protoOf(Scope).get_logger_g9gejd_k$ = function () {
    return this._koin_1.get_logger_g9gejd_k$();
  };
  protoOf(Scope).create_671r0r_k$ = function (links) {
    this.linkedScopes_1.addAll_4lagoh_k$(links);
  };
  protoOf(Scope).linkTo_7k79z5_k$ = function (scopes) {
    if (!this.isRoot_1) {
      this.linkedScopes_1.addAll_lxodh3_k$(0, toList(scopes));
    } else {
      // Inline function 'kotlin.error' call
      var message = "Can't add scope link to a root scope";
      throw IllegalStateException_init_$Create$(toString(message));
    }
  };
  protoOf(Scope).unlink_cddh9_k$ = function (scopes) {
    if (!this.isRoot_1) {
      removeAll(this.linkedScopes_1, scopes);
    } else {
      // Inline function 'kotlin.error' call
      var message = "Can't remove scope link to a root scope";
      throw IllegalStateException_init_$Create$(toString(message));
    }
  };
  protoOf(Scope).getOrNull_o6mr2b_k$ = function (clazz, qualifier, parameters) {
    var tmp;
    try {
      tmp = this.get_80ko8d_k$(clazz, qualifier, parameters);
    } catch ($p) {
      var tmp_0;
      if ($p instanceof ClosedScopeException) {
        var e = $p;
        this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$('* Scope closed - no instance found for ' + getFullName(clazz) + ' on scope ' + this.toString());
        tmp_0 = null;
      } else {
        if ($p instanceof NoDefinitionFoundException) {
          var e_0 = $p;
          this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$("* No instance found for type '" + getFullName(clazz) + "' on scope '" + this.toString() + "'");
          tmp_0 = null;
        } else {
          if ($p instanceof MissingScopeValueException) {
            var e_1 = $p;
            this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$("* No Scoped value found for type '" + getFullName(clazz) + "' on scope '" + this.toString() + "'");
            tmp_0 = null;
          } else {
            throw $p;
          }
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(Scope).getOrNull$default_g0m78f_k$ = function (clazz, qualifier, parameters, $super) {
    qualifier = qualifier === VOID ? null : qualifier;
    parameters = parameters === VOID ? null : parameters;
    return $super === VOID ? this.getOrNull_o6mr2b_k$(clazz, qualifier, parameters) : $super.getOrNull_o6mr2b_k$.call(this, clazz, qualifier, parameters);
  };
  protoOf(Scope).getOrNull_lnkgdx_k$ = function (ctx) {
    var tmp;
    try {
      tmp = this.getWithParameters_9ey1vt_k$(ctx.get_clazz_ips3zj_k$(), ctx.get_qualifier_c4gvsv_k$(), ctx.get_parameters_cl4rkd_k$());
    } catch ($p) {
      var tmp_0;
      if ($p instanceof ClosedScopeException) {
        var e = $p;
        this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$('* Scope closed - no instance found for ' + getFullName(ctx.get_clazz_ips3zj_k$()) + ' on scope ' + this.toString());
        tmp_0 = null;
      } else {
        if ($p instanceof NoDefinitionFoundException) {
          var e_0 = $p;
          this._koin_1.get_logger_g9gejd_k$().debug_fck32h_k$("* No instance found for type '" + getFullName(ctx.get_clazz_ips3zj_k$()) + "' on scope '" + this.toString() + "'");
          tmp_0 = null;
        } else {
          throw $p;
        }
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(Scope).get_80ko8d_k$ = function (clazz, qualifier, parameters) {
    return resolve(this, clazz, qualifier, parameters == null ? null : parameters());
  };
  protoOf(Scope).get$default_5e2jih_k$ = function (clazz, qualifier, parameters, $super) {
    qualifier = qualifier === VOID ? null : qualifier;
    parameters = parameters === VOID ? null : parameters;
    return $super === VOID ? this.get_80ko8d_k$(clazz, qualifier, parameters) : $super.get_80ko8d_k$.call(this, clazz, qualifier, parameters);
  };
  protoOf(Scope).getWithParameters_9ey1vt_k$ = function (clazz, qualifier, parameters) {
    return resolve(this, clazz, qualifier, parameters);
  };
  protoOf(Scope).getWithParameters$default_wpfyer_k$ = function (clazz, qualifier, parameters, $super) {
    qualifier = qualifier === VOID ? null : qualifier;
    parameters = parameters === VOID ? null : parameters;
    return $super === VOID ? this.getWithParameters_9ey1vt_k$(clazz, qualifier, parameters) : $super.getWithParameters_9ey1vt_k$.call(this, clazz, qualifier, parameters);
  };
  protoOf(Scope).getKoin_18vqwx_k$ = function () {
    return this._koin_1;
  };
  protoOf(Scope).getScope_tojh0k_k$ = function (scopeID) {
    return this.getKoin_18vqwx_k$().getScope_tojh0k_k$(scopeID);
  };
  protoOf(Scope).registerCallback_uh4cbl_k$ = function (callback) {
    // Inline function 'kotlin.collections.plusAssign' call
    this._callbacks_1.add_utx5q5_k$(callback);
  };
  protoOf(Scope).getAll_ad5k2r_k$ = function (clazz) {
    var context = new ResolutionContext(this._koin_1.get_logger_g9gejd_k$(), this, clazz);
    var tmp = this._koin_1.get_instanceRegistry_jmeu6d_k$().getAll_jbyq32_k$(clazz, context);
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = this.linkedScopes_1;
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.iterator_jk1svi_k$();
    while (_iterator__ex2g4s.hasNext_bitz1p_k$()) {
      var element = _iterator__ex2g4s.next_20eer_k$();
      var list = element.getAll_ad5k2r_k$(clazz);
      addAll_0(destination, list);
    }
    return plus(tmp, destination);
  };
  protoOf(Scope).getProperty_c8t5i6_k$ = function (key, defaultValue) {
    return this._koin_1.getProperty_c8t5i6_k$(key, defaultValue);
  };
  protoOf(Scope).getPropertyOrNull_qqvsxy_k$ = function (key) {
    return this._koin_1.getProperty_uqr2j4_k$(key);
  };
  protoOf(Scope).getProperty_uqr2j4_k$ = function (key) {
    var tmp0_elvis_lhs = this._koin_1.getProperty_uqr2j4_k$(key);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw new MissingPropertyException("Property '" + key + "' not found");
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(Scope).close_yn9xrc_k$ = function () {
    var tmp = KoinPlatformTools_getInstance();
    return tmp.synchronized_72old8_k$(this, Scope$close$lambda(this));
  };
  protoOf(Scope).toString = function () {
    return "['" + this.id_1 + "']";
  };
  function ScopeCallback() {
  }
  function get_inMs(_this__u8e3s4) {
    // Inline function 'kotlin.Long.div' call
    return _Duration___get_inWholeMicroseconds__impl__8oe8vv(_this__u8e3s4).toDouble_ygsx0s_k$() / 1000.0;
  }
  function module_0(createdAtStart, moduleDeclaration) {
    createdAtStart = createdAtStart === VOID ? false : createdAtStart;
    var module_0 = new Module(createdAtStart);
    moduleDeclaration(module_0);
    return module_0;
  }
  function ScopeDSL(scopeQualifier, module_0) {
    this.scopeQualifier_1 = scopeQualifier;
    this.module_1 = module_0;
  }
  protoOf(ScopeDSL).get_scopeQualifier_eby6kf_k$ = function () {
    return this.scopeQualifier_1;
  };
  protoOf(ScopeDSL).get_module_gqgeid_k$ = function () {
    return this.module_1;
  };
  function get_classNames() {
    _init_properties_KClassExt_kt__5ro5b2();
    return classNames;
  }
  var classNames;
  function getFullName(_this__u8e3s4) {
    _init_properties_KClassExt_kt__5ro5b2();
    var tmp0_elvis_lhs = get_classNames().get_wei43m_k$(_this__u8e3s4);
    return tmp0_elvis_lhs == null ? saveCache(_this__u8e3s4) : tmp0_elvis_lhs;
  }
  function saveCache(_this__u8e3s4) {
    _init_properties_KClassExt_kt__5ro5b2();
    var name = KoinPlatformTools_getInstance().getClassName_sthbcr_k$(_this__u8e3s4);
    // Inline function 'kotlin.collections.set' call
    get_classNames().put_4fpzoq_k$(_this__u8e3s4, name);
    return name;
  }
  var properties_initialized_KClassExt_kt_dizwhw;
  function _init_properties_KClassExt_kt__5ro5b2() {
    if (!properties_initialized_KClassExt_kt_dizwhw) {
      properties_initialized_KClassExt_kt_dizwhw = true;
      classNames = KoinPlatformTools_getInstance().safeHashMap_vw883b_k$();
    }
  }
  function getKClassDefaultName(_this__u8e3s4, kClass) {
    return 'KClass@' + kClass.hashCode();
  }
  function _set__koin__b6j8il($this, _set____db54di) {
    $this._koin_1 = _set____db54di;
  }
  function _get__koin__kul7yv_1($this) {
    return $this._koin_1;
  }
  function register($this, koinApplication) {
    if (!($this._koin_1 == null)) {
      throw new KoinApplicationAlreadyStartedException('A Koin Application has already been started');
    }
    $this._koin_1 = koinApplication.get_koin_wopbyq_k$();
  }
  function GlobalContext() {
    GlobalContext_instance = this;
    this._koin_1 = null;
  }
  protoOf(GlobalContext).get_26vq_k$ = function () {
    var tmp0_elvis_lhs = this._koin_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var message = 'KoinApplication has not been started';
      throw IllegalStateException_init_$Create$(toString(message));
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(GlobalContext).getOrNull_bcsbgg_k$ = function () {
    return this._koin_1;
  };
  protoOf(GlobalContext).stopKoin_twq61x_k$ = function () {
    var tmp0_safe_receiver = this._koin_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.close_yn9xrc_k$();
    }
    this._koin_1 = null;
  };
  protoOf(GlobalContext).startKoin_cri6n9_k$ = function (koinApplication) {
    register(this, koinApplication);
    return koinApplication;
  };
  protoOf(GlobalContext).startKoin_5fxk64_k$ = function (appDeclaration) {
    var koinApplication = Companion_getInstance_0().init_1xdsg_k$();
    register(this, koinApplication);
    appDeclaration(koinApplication);
    return koinApplication;
  };
  protoOf(GlobalContext).loadKoinModules_pgeopx_k$ = function (module_0, createEagerInstances) {
    this.get_26vq_k$().loadModules$default_98npob_k$(listOf(module_0), VOID, createEagerInstances);
  };
  protoOf(GlobalContext).loadKoinModules_vsyvvn_k$ = function (modules, createEagerInstances) {
    this.get_26vq_k$().loadModules$default_98npob_k$(modules, VOID, createEagerInstances);
  };
  protoOf(GlobalContext).unloadKoinModules_djc75l_k$ = function (module_0) {
    this.get_26vq_k$().unloadModules_7hifhu_k$(listOf(module_0));
  };
  protoOf(GlobalContext).unloadKoinModules_qk68bb_k$ = function (modules) {
    this.get_26vq_k$().unloadModules_7hifhu_k$(modules);
  };
  var GlobalContext_instance;
  function GlobalContext_getInstance() {
    if (GlobalContext_instance == null)
      new GlobalContext();
    return GlobalContext_instance;
  }
  function PrintLogger(level) {
    level = level === VOID ? Level_INFO_getInstance() : level;
    Logger.call(this, level);
  }
  protoOf(PrintLogger).display_r45kqo_k$ = function (level, msg) {
    println('[' + level.toString() + '] [Koin] ' + msg);
  };
  function generateId(_this__u8e3s4) {
    return Companion_getInstance().random_fimq0t_k$().toString();
  }
  function KoinPlatformTools() {
    KoinPlatformTools_instance = this;
  }
  protoOf(KoinPlatformTools).getStackTrace_pop6za_k$ = function (e) {
    return e.toString() + toString(split(Exception_init_$Create$().toString(), ['\n']));
  };
  protoOf(KoinPlatformTools).getClassName_sthbcr_k$ = function (kClass) {
    var tmp0_elvis_lhs = kClass.get_simpleName_r6f8py_k$();
    return tmp0_elvis_lhs == null ? getKClassDefaultName(this, kClass) : tmp0_elvis_lhs;
  };
  protoOf(KoinPlatformTools).getClassFullNameOrNull_o5jqfo_k$ = function (kClass) {
    return kClass.get_simpleName_r6f8py_k$();
  };
  protoOf(KoinPlatformTools).defaultLazyMode_cannh4_k$ = function () {
    return LazyThreadSafetyMode_NONE_getInstance();
  };
  protoOf(KoinPlatformTools).defaultLogger_loj8wr_k$ = function (level) {
    return new PrintLogger(level);
  };
  protoOf(KoinPlatformTools).defaultLogger$default_zbbg1g_k$ = function (level, $super) {
    level = level === VOID ? Level_INFO_getInstance() : level;
    return $super === VOID ? this.defaultLogger_loj8wr_k$(level) : $super.defaultLogger_loj8wr_k$.call(this, level);
  };
  protoOf(KoinPlatformTools).defaultContext_m5e9ci_k$ = function () {
    return GlobalContext_getInstance();
  };
  protoOf(KoinPlatformTools).synchronized_72old8_k$ = function (lock, block) {
    return block();
  };
  protoOf(KoinPlatformTools).safeHashMap_vw883b_k$ = function () {
    return ConcurrentMutableMap_init_$Create$();
  };
  protoOf(KoinPlatformTools).safeSet_3nxu5a_k$ = function () {
    return ConcurrentMutableSet_init_$Create$();
  };
  var KoinPlatformTools_instance;
  function KoinPlatformTools_getInstance() {
    if (KoinPlatformTools_instance == null)
      new KoinPlatformTools();
    return KoinPlatformTools_instance;
  }
  //region block: post-declaration
  protoOf(GlobalContext).loadKoinModules$default_cywt0t_k$ = loadKoinModules$default;
  protoOf(GlobalContext).loadKoinModules$default_ataqzz_k$ = loadKoinModules$default_0;
  //endregion
  //region block: exports
  _.$_$ = _.$_$ || {};
  _.$_$.a = Kind_Singleton_getInstance;
  _.$_$.b = GlobalContext_getInstance;
  _.$_$.c = Companion_getInstance_2;
  _.$_$.d = KoinPlatformTools_getInstance;
  _.$_$.e = getKoin;
  _.$_$.f = KoinComponent;
  _.$_$.g = KoinScopeComponent;
  _.$_$.h = BeanDefinition;
  _.$_$.i = KoinDefinition;
  _.$_$.j = SingleInstanceFactory;
  _.$_$.k = module_0;
  //endregion
  return _;
}));

//# sourceMappingURL=projects-core-koin-core.js.map
