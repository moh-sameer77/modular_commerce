import type {
  AppLocale,
  ClientContentMap,
  FormTarget,
  LocalizedValue,
  StoreBranding,
  StoreFormField,
  StoreTheme
} from '@modular-commerce/types';

export const defaultStoreBranding: StoreBranding = {
  logo: {
    alt: {
      ar: 'شعار نور كوميرس',
      en: 'Noor Commerce logo'
    },
    imageUrl: null,
    mark: 'NC'
  },
  wordmark: {
    ar: 'نور كوميرس',
    en: 'Noor Commerce'
  }
};

export const defaultClientContent: ClientContentMap = {
  'admin.dashboard.body': {
    ar: 'إدارة المتاجر، الصلاحيات، السمات، وإعدادات الإطلاق من مساحة عمل واحدة.',
    en: 'Configure stores, approvals, themes, and launch settings from a single workspace.'
  },
  'admin.dashboard.catalogCta': {
    ar: 'إدارة الكتالوج',
    en: 'Open catalog'
  },
  'admin.dashboard.categoriesLive': {
    ar: 'الفئات المنشورة',
    en: 'Categories live'
  },
  'admin.dashboard.coreCapabilities': {
    ar: 'القدرات الرئيسية',
    en: 'Core capabilities'
  },
  'admin.dashboard.currentCategories': {
    ar: 'الفئات الحالية',
    en: 'Current categories'
  },
  'admin.dashboard.eyebrow': {
    ar: 'مركز إدارة العمليات',
    en: 'Admin command center'
  },
  'admin.dashboard.headline': {
    ar: 'تشغيل احترافي لمنصة تجارة إلكترونية راقية ومصممة أولاً للجوال.',
    en: 'Operations built for a premium mobile-first commerce stack.'
  },
  'admin.dashboard.module.catalog.body': {
    ar: 'إدارة الكتالوج، الصور، الحالات، والظهور.',
    en: 'Catalog, media, status, and storefront visibility are managed from one place.'
  },
  'admin.dashboard.module.catalog.title': {
    ar: 'المنتجات والفئات',
    en: 'Products and categories'
  },
  'admin.dashboard.module.notifications.body': {
    ar: 'رسائل OTP، SMS، والبريد تظهر في سجل تشغيلي واضح.',
    en: 'OTP, SMS, and email events are visible in a dedicated operational log.'
  },
  'admin.dashboard.module.notifications.title': {
    ar: 'الإشعارات والمراقبة',
    en: 'Notifications and observability'
  },
  'admin.dashboard.module.orders.body': {
    ar: 'فصل واضح بين حالة الطلب وحالة الدفع والتسليم.',
    en: 'Order, payment, and fulfillment state stay separate and easier to reason about.'
  },
  'admin.dashboard.module.orders.title': {
    ar: 'الطلبات والدفع',
    en: 'Orders and payments'
  },
  'admin.dashboard.module.settings.body': {
    ar: 'حقول الدفع، OTP، والشحن تتغير من الإعدادات مباشرة.',
    en: 'Checkout fields, OTP, shipping, and pricing behavior are settings-driven.'
  },
  'admin.dashboard.module.settings.title': {
    ar: 'الإعدادات والسلوك',
    en: 'Settings and behavior'
  },
  'admin.dashboard.operationalBody': {
    ar: 'المتجر يعمل بدفعات قابلة للتهيئة، وسلوك دخول العملاء، ووضوح أعلى لسجلات الإشعارات من سطح إداري واحد.',
    en: 'The storefront is running with configurable payments, customer auth, and notification visibility from one admin surface.'
  },
  'admin.dashboard.operationalSnapshot': {
    ar: 'لقطة تشغيلية',
    en: 'Operational snapshot'
  },
  'admin.dashboard.productsAssigned': {
    ar: 'منتجات مرتبطة',
    en: 'products assigned'
  },
  'admin.dashboard.productsReady': {
    ar: 'منتجات جاهزة',
    en: 'Products ready'
  },
  'admin.dashboard.themeLabel': {
    ar: 'السمة',
    en: 'Theme'
  },
  'admin.dashboard.variantsReady': {
    ar: 'متغيرات جاهزة',
    en: 'Variants ready'
  },
  'admin.dashboard.viewNotifications': {
    ar: 'سجل الإشعارات',
    en: 'View notifications'
  },
  'admin.login.body': {
    ar: 'تجربة إدارية أكثر انضباطاً للكتالوج، الطلبات، الإعدادات، الإشعارات، والعمليات المحمية بالصلاحيات.',
    en: 'A more disciplined admin experience for catalog, orders, settings, notifications, and access-controlled operations.'
  },
  'admin.login.email': {
    ar: 'البريد الإلكتروني',
    en: 'Email'
  },
  'admin.login.eyebrow': {
    ar: 'وصول الإدارة',
    en: 'Admin access'
  },
  'admin.login.formEyebrow': {
    ar: 'تسجيل الدخول',
    en: 'Sign in'
  },
  'admin.login.formTitle': {
    ar: 'دخول الإدارة',
    en: 'Admin login'
  },
  'admin.login.item.auth.body': {
    ar: 'جلسات الإدارة تصدر عبر ملف تعريف HttpOnly لتعامل أكثر أماناً في المتصفح.',
    en: 'Admin sessions are issued through an HttpOnly cookie for safer browser handling.'
  },
  'admin.login.item.auth.title': {
    ar: 'جلسة JWT محمية',
    en: 'JWT session cookie'
  },
  'admin.login.item.locale.body': {
    ar: 'تظل سير العمل الثنائية اللغة والدعم الأردني متاحة من سطح التشغيل نفسه.',
    en: 'Jordan-first bilingual workflows stay supported from the same control surface.'
  },
  'admin.login.item.locale.title': {
    ar: 'تشغيل ثنائي اللغة',
    en: 'Operationally aligned'
  },
  'admin.login.item.rbac.body': {
    ar: 'إجراءات الكتالوج والطلبات والإعدادات والإشعارات مرتبطة بالصلاحيات.',
    en: 'Catalog, order, settings, and notification actions are permission-scoped.'
  },
  'admin.login.item.rbac.title': {
    ar: 'جاهز للصلاحيات',
    en: 'RBAC ready'
  },
  'admin.login.password': {
    ar: 'كلمة المرور',
    en: 'Password'
  },
  'admin.login.submit': {
    ar: 'تسجيل الدخول',
    en: 'Sign in'
  },
  'admin.login.title': {
    ar: 'تشغيل آمن لغرفة تحكم تجارية راقية.',
    en: 'Secure operations for a premium commerce control room.'
  },
  'admin.nav.catalog': {
    ar: 'الكتالوج',
    en: 'Catalog'
  },
  'admin.nav.dashboard': {
    ar: 'لوحة التحكم',
    en: 'Dashboard'
  },
  'admin.nav.notifications': {
    ar: 'التنبيهات',
    en: 'Notifications'
  },
  'admin.nav.orders': {
    ar: 'الطلبات',
    en: 'Orders'
  },
  'admin.nav.settings': {
    ar: 'الإعدادات',
    en: 'Settings'
  },
  'admin.notifications.body': {
    ar: 'سجل تشغيلي أوضح لرسائل OTP والتنبيهات النصية ورسائل البريد.',
    en: 'A clearer operational feed for OTP messages, SMS events, and transactional emails.'
  },
  'admin.notifications.email': {
    ar: 'البريد الإلكتروني',
    en: 'Email'
  },
  'admin.notifications.emailLogs': {
    ar: 'سجلات البريد',
    en: 'Email logs'
  },
  'admin.notifications.noEmail': {
    ar: 'لا توجد رسائل بريد مطابقة.',
    en: 'No matching email logs.'
  },
  'admin.notifications.noSms': {
    ar: 'لا توجد رسائل نصية مطابقة.',
    en: 'No matching SMS logs.'
  },
  'admin.notifications.recent24h': {
    ar: 'آخر 24 ساعة',
    en: 'Recent 24h'
  },
  'admin.notifications.search': {
    ar: 'بحث بالرسالة أو المستلم',
    en: 'Search by message, subject, or recipient'
  },
  'admin.notifications.sms': {
    ar: 'رسائل نصية',
    en: 'SMS'
  },
  'admin.notifications.smsLogs': {
    ar: 'سجلات الرسائل النصية',
    en: 'SMS logs'
  },
  'admin.notifications.title': {
    ar: 'سجل التنبيهات',
    en: 'Notification logs'
  },
  'admin.orderDetail.customer': {
    ar: 'العميل والشحن',
    en: 'Customer and shipping'
  },
  'admin.orderDetail.financial': {
    ar: 'الملخص المالي',
    en: 'Financial summary'
  },
  'admin.orderDetail.items': {
    ar: 'العناصر',
    en: 'Items'
  },
  'admin.orderDetail.shipping': {
    ar: 'الشحن',
    en: 'Shipping'
  },
  'admin.orderDetail.status': {
    ar: 'الحالة',
    en: 'Status'
  },
  'admin.orderDetail.subtotal': {
    ar: 'الإجمالي الفرعي',
    en: 'Subtotal'
  },
  'admin.orderDetail.tax': {
    ar: 'الضريبة',
    en: 'Tax'
  },
  'admin.orderDetail.title': {
    ar: 'تفاصيل الطلب',
    en: 'Order detail'
  },
  'admin.orderDetail.total': {
    ar: 'الإجمالي',
    en: 'Total'
  },
  'admin.orderDetail.body': {
    ar: 'عرض أوضح للعناصر، العميل، والدفع مع إجراء تحديث الحالة في نفس السياق.',
    en: 'A clearer operational layout for items, customer context, payment state, and status control.'
  },
  'admin.orders.all': {
    ar: 'الكل',
    en: 'All'
  },
  'admin.orders.body': {
    ar: 'قائمة طلبات أوضح بصرياً تبرز الحالة والدفع والإجمالي بدون ازدحام.',
    en: 'A cleaner order queue that surfaces status, payment state, and value with less visual clutter.'
  },
  'admin.orders.count': {
    ar: 'طلبات',
    en: 'orders'
  },
  'admin.orders.open': {
    ar: 'فتح الطلب',
    en: 'Open order'
  },
  'admin.orders.search': {
    ar: 'بحث بالطلب أو العميل',
    en: 'Search order or customer'
  },
  'admin.orders.title': {
    ar: 'إدارة الطلبات',
    en: 'Order management'
  },
  'admin.settings.branding': {
    ar: 'الهوية والسمة',
    en: 'Brand and theme'
  },
  'admin.settings.body': {
    ar: 'إعدادات تشغيلية أوضح، مقسمة حسب المهمة: هوية العميل، شاشات النماذج، ونصوص التطبيق.',
    en: 'A clearer settings workspace split by task: client identity, form screens, and application copy.'
  },
  'admin.settings.brandingHelp': {
    ar: 'أدر اسم المتجر، الشعار، والهوية البصرية المشتركة بين الإدارة والواجهة من شاشة واحدة.',
    en: 'Manage the store name, logo, and shared brand identity used by both admin and storefront from one screen.'
  },
  'admin.settings.checkoutFields': {
    ar: 'شاشات النماذج',
    en: 'Form screens'
  },
  'admin.settings.checkoutHelp': {
    ar: 'عدل الحقول، الترتيب، والإلزامية لكل شاشة نموذج بدون التعامل مع بنية خام.',
    en: 'Adjust fields, ordering, and required state for each form screen without touching raw structures.'
  },
  'admin.settings.content': {
    ar: 'النصوص والترجمات',
    en: 'Strings and translations'
  },
  'admin.settings.contentHelp': {
    ar: 'حرر نصوص التطبيق والترجمات كحقول واضحة ضمن أقسام مفهومة بدلاً من تعديل JSON.',
    en: 'Edit application copy and translations as clear fields grouped into sections instead of editing JSON.'
  },
  'admin.settings.customerOtp': {
    ar: 'تفعيل دخول OTP للعملاء',
    en: 'Enable customer OTP login'
  },
  'admin.settings.invalidJson': {
    ar: 'أحد الحقول غير صالح. راجع القيم ثم أعد الحفظ.',
    en: 'One of the fields is invalid. Review the values and try saving again.'
  },
  'admin.settings.labelAr': {
    ar: 'التسمية العربية',
    en: 'Label (AR)'
  },
  'admin.settings.labelEn': {
    ar: 'التسمية الإنجليزية',
    en: 'Label (EN)'
  },
  'admin.settings.operationalBody': {
    ar: 'هذه الإعدادات تؤثر مباشرة على الرسوم، الدفع، وسلوك الواجهة منذ أول تحميل.',
    en: 'These settings directly affect pricing, payment availability, and storefront behavior from first load.'
  },
  'admin.settings.operationalTitle': {
    ar: 'تشغيل المتجر',
    en: 'Store operations'
  },
  'admin.settings.payments': {
    ar: 'طرق الدفع',
    en: 'Payment methods'
  },
  'admin.settings.required': {
    ar: 'إلزامي',
    en: 'Required'
  },
  'admin.settings.save': {
    ar: 'حفظ',
    en: 'Save'
  },
  'admin.settings.shippingFee': {
    ar: 'رسوم الشحن',
    en: 'Shipping fee'
  },
  'admin.settings.storeName': {
    ar: 'اسم المتجر',
    en: 'Store name'
  },
  'admin.settings.theme': {
    ar: 'السمة والألوان',
    en: 'Theme and colors'
  },
  'admin.settings.themeHelp': {
    ar: 'تحكم باسم السمة، لوحة الألوان، نصف القطر، وخطوط العرض والنص مع معاينة أوضح.',
    en: 'Control the theme name, palette, radius, and display/body font stacks with a clearer preview.'
  },
  'admin.settings.title': {
    ar: 'إعدادات المتجر',
    en: 'Store settings'
  },
  'admin.settings.taxRate': {
    ar: 'نسبة الضريبة',
    en: 'Tax rate'
  },
  'admin.settings.sort': {
    ar: 'الترتيب',
    en: 'Sort order'
  },
  'admin.settings.brandSaved': {
    ar: 'تم حفظ إعدادات الهوية والسمة',
    en: 'Brand and theme settings saved'
  },
  'admin.settings.saveError': {
    ar: 'تعذر حفظ الإعدادات الحالية.',
    en: 'Unable to save the current settings.'
  },
  'admin.settings.brandingAndThemeTab': {
    ar: 'الهوية والسمة',
    en: 'Brand and theme'
  },
  'admin.settings.formsTab': {
    ar: 'شاشات النماذج',
    en: 'Form screens'
  },
  'admin.settings.stringsTab': {
    ar: 'النصوص والترجمات',
    en: 'Strings'
  },
  'admin.settings.screenIntro': {
    ar: 'مساحة إعدادات أوضح تمنح كل مهمة شاشة مناسبة: الهوية، النماذج، أو النصوص.',
    en: 'A clearer settings workspace that gives each task its own screen: branding, forms, or application copy.'
  },
  'admin.settings.previewTitle': {
    ar: 'معاينة العميل',
    en: 'Client preview'
  },
  'admin.settings.previewBody': {
    ar: 'هذه المعاينة تستخدم القيم نفسها التي يقرأها المتجر ولوحة الإدارة.',
    en: 'This preview uses the same values consumed by both storefront and admin.'
  },
  'admin.settings.identityTitle': {
    ar: 'هوية العميل',
    en: 'Client identity'
  },
  'admin.settings.identityBody': {
    ar: 'عدل اسم المتجر، الشعار، والـ wordmark من حقول مباشرة وسهلة التحرير.',
    en: 'Edit the store name, logo, and wordmark from direct fields that are easier to manage.'
  },
  'admin.settings.logoImageUrl': {
    ar: 'رابط صورة الشعار',
    en: 'Logo image URL'
  },
  'admin.settings.logoMark': {
    ar: 'الاختصار على الشعار',
    en: 'Logo mark'
  },
  'admin.settings.wordmarkAr': {
    ar: 'Wordmark بالعربية',
    en: 'Wordmark in Arabic'
  },
  'admin.settings.wordmarkEn': {
    ar: 'Wordmark بالإنجليزية',
    en: 'Wordmark in English'
  },
  'admin.settings.logoAltAr': {
    ar: 'وصف الشعار بالعربية',
    en: 'Logo alt in Arabic'
  },
  'admin.settings.logoAltEn': {
    ar: 'وصف الشعار بالإنجليزية',
    en: 'Logo alt in English'
  },
  'admin.settings.themeTitle': {
    ar: 'الألوان والخطوط',
    en: 'Theme tokens'
  },
  'admin.settings.themeBody': {
    ar: 'عدل ألوان العميل، نصف القطر، وخطوط النصوص والعناوين من حقول منفصلة.',
    en: 'Adjust client colors, radius, and the body/display font stacks from dedicated fields.'
  },
  'admin.settings.themeName': {
    ar: 'اسم السمة',
    en: 'Theme name'
  },
  'admin.settings.radius': {
    ar: 'نصف القطر',
    en: 'Radius'
  },
  'admin.settings.bodyFont': {
    ar: 'خط النصوص',
    en: 'Body font stack'
  },
  'admin.settings.displayFont': {
    ar: 'خط العناوين',
    en: 'Display font stack'
  },
  'admin.settings.paymentChannels': {
    ar: 'قنوات الدفع',
    en: 'Payment channels'
  },
  'admin.settings.saveClientSettings': {
    ar: 'حفظ إعدادات العميل',
    en: 'Save client settings'
  },
  'admin.settings.formsTitle': {
    ar: 'شاشات النماذج',
    en: 'Form screens'
  },
  'admin.settings.formsBody': {
    ar: 'كل نموذج له شاشة مستقلة لعرض الحقول وإضافة أو حذف أو تعديل العناصر بسهولة.',
    en: 'Each form has its own screen for viewing, adding, deleting, and editing fields more easily.'
  },
  'admin.settings.noForms': {
    ar: 'لا توجد شاشات نماذج متاحة حالياً.',
    en: 'No form screens are currently available.'
  },
  'admin.settings.addField': {
    ar: 'إضافة حقل',
    en: 'Add field'
  },
  'admin.settings.addFieldTo': {
    ar: 'إضافة حقل إلى {form}',
    en: 'Add field to {form}'
  },
  'admin.settings.fieldsOnScreen': {
    ar: '{count} حقول في هذه الشاشة',
    en: '{count} fields on this screen'
  },
  'admin.settings.fieldCount': {
    ar: '{count} حقول',
    en: '{count} fields'
  },
  'admin.settings.fieldKey': {
    ar: 'المفتاح البرمجي',
    en: 'Field key'
  },
  'admin.settings.fieldType': {
    ar: 'نوع الحقل',
    en: 'Field type'
  },
  'admin.settings.placeholderAr': {
    ar: 'Placeholder بالعربية',
    en: 'Placeholder in Arabic'
  },
  'admin.settings.placeholderEn': {
    ar: 'Placeholder بالإنجليزية',
    en: 'Placeholder in English'
  },
  'admin.settings.helpTextAr': {
    ar: 'نص مساعد بالعربية',
    en: 'Help text in Arabic'
  },
  'admin.settings.helpTextEn': {
    ar: 'نص مساعد بالإنجليزية',
    en: 'Help text in English'
  },
  'admin.settings.requiredField': {
    ar: 'حقل إلزامي',
    en: 'Required field'
  },
  'admin.settings.cancel': {
    ar: 'إلغاء',
    en: 'Cancel'
  },
  'admin.settings.deleteField': {
    ar: 'حذف الحقل',
    en: 'Delete field'
  },
  'admin.settings.saveField': {
    ar: 'حفظ الحقل',
    en: 'Save field'
  },
  'admin.settings.fieldAdded': {
    ar: 'تمت إضافة الحقل',
    en: 'Field added'
  },
  'admin.settings.fieldSaved': {
    ar: 'تم حفظ الحقل',
    en: 'Field saved'
  },
  'admin.settings.fieldDeleted': {
    ar: 'تم حذف الحقل',
    en: 'Field deleted'
  },
  'admin.settings.fieldActionError': {
    ar: 'تعذر تحديث الحقل.',
    en: 'Unable to update the field.'
  },
  'admin.settings.form.checkout': {
    ar: 'نموذج الدفع',
    en: 'Checkout form'
  },
  'admin.settings.form.registration': {
    ar: 'نموذج التسجيل',
    en: 'Registration form'
  },
  'admin.settings.form.address': {
    ar: 'نموذج العنوان',
    en: 'Address form'
  },
  'admin.settings.stringsTitle': {
    ar: 'نصوص التطبيق والترجمات',
    en: 'Application strings and translations'
  },
  'admin.settings.stringsBody': {
    ar: 'حرر النصوص كحقول منظمة حسب القسم واللغة، مع بحث أسرع وشاشة أوضح للترجمات.',
    en: 'Edit strings as organized fields by section and language, with faster search and a clearer translation screen.'
  },
  'admin.settings.searchStrings': {
    ar: 'ابحث بالمفتاح أو النص',
    en: 'Search by key or copy'
  },
  'admin.settings.saveStrings': {
    ar: 'حفظ النصوص والترجمات',
    en: 'Save strings and translations'
  },
  'admin.settings.stringsSaved': {
    ar: 'تم حفظ النصوص والترجمات',
    en: 'Strings and translations saved'
  },
  'admin.settings.stringsError': {
    ar: 'تعذر حفظ النصوص والترجمات.',
    en: 'Unable to save strings and translations.'
  },
  'admin.settings.noStrings': {
    ar: 'لا توجد نصوص مطابقة لهذا البحث داخل هذا القسم.',
    en: 'No matching strings were found in this section.'
  },
  'admin.settings.fieldType.text': {
    ar: 'نص',
    en: 'Text'
  },
  'admin.settings.fieldType.textarea': {
    ar: 'نص طويل',
    en: 'Textarea'
  },
  'admin.settings.fieldType.phone': {
    ar: 'هاتف',
    en: 'Phone'
  },
  'admin.settings.fieldType.email': {
    ar: 'بريد إلكتروني',
    en: 'Email'
  },
  'admin.settings.fieldType.number': {
    ar: 'رقم',
    en: 'Number'
  },
  'admin.settings.fieldType.date': {
    ar: 'تاريخ',
    en: 'Date'
  },
  'admin.settings.fieldType.dropdown': {
    ar: 'قائمة',
    en: 'Dropdown'
  },
  'admin.settings.fieldType.checkbox': {
    ar: 'اختيار',
    en: 'Checkbox'
  },
  'admin.settings.fieldType.radio': {
    ar: 'خيار واحد',
    en: 'Radio'
  },
  'admin.settings.fieldType.toggle': {
    ar: 'مفتاح تبديل',
    en: 'Toggle'
  },
  'admin.shell.operationsBody': {
    ar: 'غرفة تحكم أوضح لإدارة الكتالوج، الطلبات، الإشعارات، الدفع، وسلوك دخول العملاء.',
    en: 'A cleaner control room for catalog, orders, notifications, payments, and customer auth behavior.'
  },
  'admin.shell.operationsEyebrow': {
    ar: 'مسار التشغيل',
    en: 'Operations rail'
  },
  'admin.shell.operationsTitle': {
    ar: 'MEPS + COD + OTP',
    en: 'MEPS + COD + OTP'
  },
  'admin.shell.signOut': {
    ar: 'تسجيل الخروج',
    en: 'Log out'
  },
  'admin.status.next': {
    ar: 'الحالة التالية',
    en: 'Next status'
  },
  'admin.status.update': {
    ar: 'تحديث الحالة',
    en: 'Update status'
  },
  'common.close': {
    ar: 'إغلاق التنبيه',
    en: 'Close announcement'
  },
  'common.explore': {
    ar: 'استكشف الكل',
    en: 'Explore catalog'
  },
  'common.items': {
    ar: 'منتج',
    en: 'items'
  },
  'common.viewDetails': {
    ar: 'عرض التفاصيل',
    en: 'View details'
  },
  'catalog.active': {
    ar: 'نشط',
    en: 'Active'
  },
  'catalog.body': {
    ar: 'لوحة كتالوج أوضح بصرياً تجمع الإدخال السريع مع حالة المخزون والنشر بدون ازدحام.',
    en: 'A cleaner catalog workspace that combines fast entry with clearer inventory and publishing state.'
  },
  'catalog.categories': {
    ar: 'الفئات',
    en: 'Categories'
  },
  'catalog.categoryBody': {
    ar: 'أنشئ فئات متعددة اللغة ثم راقب وضعها وعدد المنتجات المرتبطة بها من نفس الشاشة.',
    en: 'Create multilingual categories, then monitor status and linked product counts from the same screen.'
  },
  'catalog.categoryDescriptionAr': {
    ar: 'وصف الفئة بالعربية',
    en: 'Category description in Arabic'
  },
  'catalog.categoryDescriptionEn': {
    ar: 'وصف الفئة بالإنجليزية',
    en: 'Category description in English'
  },
  'catalog.categoryNameAr': {
    ar: 'اسم الفئة بالعربية',
    en: 'Category name in Arabic'
  },
  'catalog.categoryNameEn': {
    ar: 'اسم الفئة بالإنجليزية',
    en: 'Category name in English'
  },
  'catalog.compareAtPrice': {
    ar: 'سعر قبل الخصم',
    en: 'Compare at price'
  },
  'catalog.createCategory': {
    ar: 'إضافة فئة',
    en: 'Create category'
  },
  'catalog.createProduct': {
    ar: 'إضافة منتج',
    en: 'Create product'
  },
  'catalog.draft': {
    ar: 'مسودة',
    en: 'Draft'
  },
  'catalog.filter': {
    ar: 'التصفية',
    en: 'Filter'
  },
  'catalog.hidden': {
    ar: 'مخفي',
    en: 'Hidden'
  },
  'catalog.imageUrl': {
    ar: 'رابط الصورة',
    en: 'Image URL'
  },
  'catalog.linkedProducts': {
    ar: 'منتجات مرتبطة',
    en: 'linked products'
  },
  'catalog.lowStockThreshold': {
    ar: 'حد التنبيه',
    en: 'Low stock alert'
  },
  'catalog.noCategories': {
    ar: 'أنشئ فئة واحدة على الأقل قبل إضافة منتج.',
    en: 'Create at least one category before adding a product.'
  },
  'catalog.price': {
    ar: 'السعر',
    en: 'Price'
  },
  'catalog.productDescriptionAr': {
    ar: 'وصف المنتج بالعربية',
    en: 'Product description in Arabic'
  },
  'catalog.productDescriptionEn': {
    ar: 'وصف المنتج بالإنجليزية',
    en: 'Product description in English'
  },
  'catalog.productNameAr': {
    ar: 'اسم المنتج بالعربية',
    en: 'Product name in Arabic'
  },
  'catalog.productNameEn': {
    ar: 'اسم المنتج بالإنجليزية',
    en: 'Product name in English'
  },
  'catalog.productSearch': {
    ar: 'بحث بالمنتج أو SKU',
    en: 'Search product or SKU'
  },
  'catalog.products': {
    ar: 'المنتجات',
    en: 'Products'
  },
  'catalog.productsBody': {
    ar: 'سير عمل أوضح لإضافة المنتج مع التسعير والمخزون والنشر.',
    en: 'A clearer workflow for product entry, pricing, inventory, and publishing.'
  },
  'catalog.publish': {
    ar: 'نشر',
    en: 'Publish'
  },
  'catalog.published': {
    ar: 'منشور',
    en: 'Published'
  },
  'catalog.searchCategories': {
    ar: 'بحث بالفئة أو الرابط',
    en: 'Search category or slug'
  },
  'catalog.selectCategory': {
    ar: 'اختر الفئة',
    en: 'Select category'
  },
  'catalog.shortDescriptionAr': {
    ar: 'وصف قصير بالعربية',
    en: 'Short description in Arabic'
  },
  'catalog.shortDescriptionEn': {
    ar: 'وصف قصير بالإنجليزية',
    en: 'Short description in English'
  },
  'catalog.sku': {
    ar: 'SKU',
    en: 'SKU'
  },
  'catalog.slug': {
    ar: 'الرابط المختصر',
    en: 'Slug'
  },
  'catalog.sort': {
    ar: 'الترتيب',
    en: 'Sort order'
  },
  'catalog.status': {
    ar: 'الحالة',
    en: 'Status'
  },
  'catalog.stockQuantity': {
    ar: 'الكمية',
    en: 'Stock quantity'
  },
  'catalog.title': {
    ar: 'مساحة الكتالوج',
    en: 'Catalog workspace'
  },
  'catalog.toggleCategory': {
    ar: 'تبديل الحالة',
    en: 'Toggle status'
  },
  'catalog.toggleVisibility': {
    ar: 'تبديل الظهور',
    en: 'Toggle visibility'
  },
  'catalog.unpublish': {
    ar: 'إلغاء النشر',
    en: 'Unpublish'
  },
  'catalog.visibility': {
    ar: 'الظهور',
    en: 'Visibility'
  },
  'catalog.visible': {
    ar: 'ظاهر',
    en: 'Visible'
  },
  'store.meta.description': {
    ar: 'مرحباً بك في هذا المتجر الإلكتروني الراقي متعدد اللغات.',
    en: 'Welcome to this premium bilingual commerce storefront.'
  },
  'storefront.announcement': {
    ar: 'أساس تجارة إلكترونية مهيأ للأردن مع دعم كامل للإنجليزية والعربية من البداية.',
    en: 'Jordan-ready commerce foundation with English and Arabic experiences built in.'
  },
  'storefront.footer.aboutBody': {
    ar: 'منصة تجارة إلكترونية حديثة مصممة للسوق الأردني، تدعم العربية والإنجليزية.',
    en: 'A modern ecommerce platform designed for the Jordanian market, with full Arabic and English support.'
  },
  'storefront.footer.contactUs': {
    ar: 'تواصل معنا',
    en: 'Contact Us'
  },
  'storefront.footer.copyright': {
    ar: '© 2026 نور كوميرس. جميع الحقوق محفوظة.',
    en: '© 2026 Noor Commerce. All rights reserved.'
  },
  'storefront.footer.faq': {
    ar: 'الأسئلة الشائعة',
    en: 'FAQ'
  },
  'storefront.footer.madeInJordan': {
    ar: 'صُنع في الأردن',
    en: 'Made in Jordan'
  },
  'storefront.footer.paymentTitle': {
    ar: 'طرق الدفع',
    en: 'Payment methods'
  },
  'storefront.footer.quickLinks': {
    ar: 'روابط سريعة',
    en: 'Quick links'
  },
  'storefront.footer.returns': {
    ar: 'الإرجاع والاستبدال',
    en: 'Returns and exchange'
  },
  'storefront.footer.shipping': {
    ar: 'سياسة الشحن',
    en: 'Shipping policy'
  },
  'storefront.footer.support': {
    ar: 'الدعم',
    en: 'Support'
  },
  'storefront.header.marketLabel': {
    ar: 'متجر الأردن',
    en: 'Jordan store'
  },
  'storefront.home.checkoutIntro': {
    ar: 'الشراء كضيف، والدفع عند الاستلام، وMEPS كلها مبنية كتدفقات دفع قابلة للتهيئة منذ اليوم الأول.',
    en: 'Guest checkout, COD, and MEPS are modeled as configurable payment flows from day one.'
  },
  'storefront.home.collectionsEyebrow': {
    ar: 'مجموعات مختارة',
    en: 'Curated collections'
  },
  'storefront.home.collectionsTitle': {
    ar: 'طقوس يومية مصاغة بعناية مع حضور هادئ وواضح.',
    en: 'Daily rituals with a calmer, more editorial merchandising rhythm.'
  },
  'storefront.home.featuredTitle': {
    ar: 'أقسام واجهة تحريرية أنيقة بمكونات قابلة لإعادة الاستخدام.',
    en: 'Editorial storefront sections with reusable content blocks.'
  },
  'storefront.home.heroBody': {
    ar: 'ابنِ منصة تجارة واحدة أنيقة، ثم عدّل العلامة التجارية، النماذج، وسائل الدفع، وسير العمل لكل عميل بدون تفريعات برمجية.',
    en: 'Build one elegant commerce base, then adapt branding, forms, payments, and operational workflows per deployment without code forks.'
  },
  'storefront.home.heroCaption': {
    ar: 'عناية يومية مستوحاة من الطقوس الطبيعية',
    en: 'Ritual-led skincare for modern, bilingual commerce'
  },
  'storefront.home.heroEyebrow': {
    ar: 'منصة تجارة قابلة لإعادة الاستخدام',
    en: 'Reusable commerce platform'
  },
  'storefront.home.heroTitle': {
    ar: 'واجهة متجر تأسيسية مصممة لعلامات راقية في الأردن وما بعده.',
    en: 'A storefront foundation shaped for premium brands in Jordan and beyond.'
  },
  'storefront.home.ingredientBody': {
    ar: 'مساحات أهدأ، وتسلسل بصري أوضح، وعرض أكثر دفئاً للمنتجات ليبدو المتجر أقرب إلى علامة عناية راقية لا مجرد كتالوج.',
    en: 'The page shifts toward a beauty-editorial tone: softer hierarchy, warmer materials, and more breathing room around every commercial decision.'
  },
  'storefront.home.ingredientEyebrow': {
    ar: 'فلسفة المتجر',
    en: 'Storefront direction'
  },
  'storefront.home.ingredientTitle': {
    ar: 'مستوحى من الطبيعة، ومهيأ لتجربة عربية وإنجليزية متقنة.',
    en: 'Inspired by nature, adapted for a polished Arabic and English storefront.'
  },
  'storefront.home.listingAction': {
    ar: 'استكشف الكل',
    en: 'Browse all'
  },
  'storefront.home.localShipping': {
    ar: 'الشحن المحلي',
    en: 'Local shipping'
  },
  'storefront.home.checkoutReady': {
    ar: 'الدفع المتاح',
    en: 'Checkout ready'
  },
  'storefront.home.transparentFees': {
    ar: 'رسوم واضحة قبل إتمام الطلب.',
    en: 'Transparent fees before checkout.'
  },
  'storefront.home.partners': {
    ar: 'ظهور بصري يليق بعلامة عناية حديثة',
    en: 'A visual language built for modern wellness brands'
  },
  'storefront.home.asSeenIn': {
    ar: 'كما يظهر في',
    en: 'As seen in'
  },
  'storefront.home.market': {
    ar: 'السوق',
    en: 'Market'
  },
  'storefront.home.payments': {
    ar: 'الدفع',
    en: 'Payments'
  },
  'storefront.home.localesLabel': {
    ar: 'اللغات',
    en: 'Locales'
  },
  'storefront.home.productIntro': {
    ar: 'وحدات أنيقة، وطباعة دافئة، وتسلسل بصري قوي للجوال يمنح المتجر حضوراً مميزاً من أول نظرة.',
    en: 'Elegant modules, warm typography, and confident mobile hierarchy set the tone for a premium catalog experience.'
  },
  'storefront.home.sectionTitle': {
    ar: 'تصميم فاخر يظهر جودته من أول تمريرة.',
    en: 'Designed to feel premium on the first scroll.'
  },
  'storefront.home.storyBody': {
    ar: 'هذا الاتجاه يعيد صياغة الواجهة بروح تجميلية أكثر تحرراً: ألوان ترابية، عناوين تحريرية كبيرة، ومساحات بيضاء تمنح المنتج وقتاً ليظهر قيمته.',
    en: 'This direction borrows the Figma page mood rather than copying it literally: moss and cream tones, oversized serif headlines, and spacious product presentation.'
  },
  'storefront.home.storyEyebrow': {
    ar: 'عن التجربة',
    en: 'About the experience'
  },
  'storefront.home.storyNote': {
    ar: 'الدفع المحلي، الشحن الواضح، ودعم اللغتين كلها تبقى موجودة لكن داخل واجهة أكثر هدوءاً وثقة.',
    en: 'Local payments, transparent shipping, and bilingual support remain front and center, but inside a calmer and more premium composition.'
  },
  'storefront.home.storyTitle': {
    ar: 'واجهة متجر أقرب إلى مجلة عناية راقية منها إلى قائمة منتجات مزدحمة.',
    en: 'A storefront that feels closer to a beauty editorial than a dense product grid.'
  },
  'storefront.home.stats.locales': {
    ar: 'لغات المتجر',
    en: 'Store languages'
  },
  'storefront.home.stats.payments': {
    ar: 'وسائل الدفع',
    en: 'Payment rails'
  },
  'storefront.home.stats.tax': {
    ar: 'ضريبة السوق',
    en: 'Market tax'
  },
  'storefront.home.trust.operational.body': {
    ar: 'التفاصيل التشغيلية مثل الدفع والضريبة والشحن ما زالت واضحة لكن بدون ضجيج بصري.',
    en: 'Shipping, tax, and payment readiness stay visible without overpowering the page.'
  },
  'storefront.home.trust.operational.title': {
    ar: 'ثقة تشغيلية بهدوء',
    en: 'Operational clarity'
  },
  'storefront.home.trust.palette.body': {
    ar: 'ألوان حكيمية هادئة وتباين محسوب يجعل القراءة والتنقل أكثر راحة على الجوال.',
    en: 'A softer sage-and-cream palette gives mobile browsing a calmer, more tactile feel.'
  },
  'storefront.home.trust.palette.title': {
    ar: 'نغمة بصرية طبيعية',
    en: 'Nature-led palette'
  },
  'storefront.home.trust.products.body': {
    ar: 'المنتجات تظهر كقطع أساسية داخل طقوس يومية مع مساحة أكبر للصورة والسعر والاسم.',
    en: 'Products are framed like hero rituals with more room for image, price, and category context.'
  },
  'storefront.home.trust.products.title': {
    ar: 'عرض تحريري للمنتجات',
    en: 'Editorial merchandising'
  },
  'storefront.nav.account': {
    ar: 'الحساب',
    en: 'Account'
  },
  'storefront.nav.cart': {
    ar: 'السلة',
    en: 'Cart'
  },
  'storefront.nav.checkout': {
    ar: 'الدفع',
    en: 'Checkout'
  },
  'storefront.nav.home': {
    ar: 'الرئيسية',
    en: 'Home'
  },
  'storefront.nav.products': {
    ar: 'المنتجات',
    en: 'Products'
  }
};

export type ClientContentSection = {
  entries: string[];
  id: string;
  label: LocalizedValue<string>;
};

type DefaultStoreFormDefinition = {
  fields: Array<Omit<StoreFormField, 'id'>>;
  isActive: boolean;
  name: LocalizedValue<string>;
  target: FormTarget;
};

const contentSectionOrder: Array<{ id: string; label: LocalizedValue<string> }> = [
  { id: 'admin.dashboard', label: { ar: 'لوحة التحكم', en: 'Dashboard' } },
  { id: 'admin.login', label: { ar: 'دخول الإدارة', en: 'Admin login' } },
  { id: 'admin.nav', label: { ar: 'التنقل الإداري', en: 'Admin navigation' } },
  { id: 'admin.notifications', label: { ar: 'الإشعارات', en: 'Notifications' } },
  { id: 'admin.orderDetail', label: { ar: 'تفاصيل الطلب', en: 'Order detail' } },
  { id: 'admin.orders', label: { ar: 'إدارة الطلبات', en: 'Orders' } },
  { id: 'admin.settings', label: { ar: 'إعدادات الإدارة', en: 'Settings copy' } },
  { id: 'admin.shell', label: { ar: 'غلاف الإدارة', en: 'Admin shell' } },
  { id: 'admin.status', label: { ar: 'حالة الطلب', en: 'Status actions' } },
  { id: 'catalog', label: { ar: 'الكتالوج', en: 'Catalog' } },
  { id: 'common', label: { ar: 'عناصر مشتركة', en: 'Common' } },
  { id: 'store.meta', label: { ar: 'بيانات المتجر', en: 'Store metadata' } },
  { id: 'storefront.footer', label: { ar: 'تذييل المتجر', en: 'Storefront footer' } },
  { id: 'storefront.header', label: { ar: 'رأس المتجر', en: 'Storefront header' } },
  { id: 'storefront.home', label: { ar: 'الصفحة الرئيسية', en: 'Homepage' } },
  { id: 'storefront.nav', label: { ar: 'تنقل المتجر', en: 'Storefront navigation' } }
];

export const clientContentSections: ClientContentSection[] = contentSectionOrder
  .map((section) => ({
    entries: Object.keys(defaultClientContent).filter((key) => key.startsWith(`${section.id}.`)),
    id: section.id,
    label: section.label
  }))
  .filter((section) => section.entries.length > 0);

function createField(
  key: string,
  type: StoreFormField['type'],
  sortOrder: number,
  label: LocalizedValue<string>,
  required: boolean,
  placeholder?: LocalizedValue<string>,
  helpText?: LocalizedValue<string>
): Omit<StoreFormField, 'id'> {
  return {
    helpText: helpText ?? { ar: '', en: '' },
    key,
    label,
    placeholder: placeholder ?? label,
    required,
    sortOrder,
    type
  };
}

export const defaultStoreForms: DefaultStoreFormDefinition[] = [
  {
    fields: [
      createField('phone', 'phone', 0, { ar: 'رقم الهاتف', en: 'Phone number' }, true),
      createField('fullName', 'text', 1, { ar: 'الاسم الكامل', en: 'Full name' }, true),
      createField('city', 'text', 2, { ar: 'المدينة', en: 'City' }, true),
      createField('addressLine', 'text', 3, { ar: 'العنوان', en: 'Address line' }, true),
      createField('notes', 'textarea', 4, { ar: 'ملاحظات التوصيل', en: 'Delivery notes' }, false)
    ],
    isActive: true,
    name: { ar: 'نموذج الدفع', en: 'Checkout form' },
    target: 'CHECKOUT'
  },
  {
    fields: [
      createField('fullName', 'text', 0, { ar: 'الاسم الكامل', en: 'Full name' }, true),
      createField('phoneNumber', 'phone', 1, { ar: 'رقم الهاتف', en: 'Phone number' }, true),
      createField('password', 'text', 2, { ar: 'كلمة المرور', en: 'Password' }, true)
    ],
    isActive: true,
    name: { ar: 'نموذج التسجيل', en: 'Registration form' },
    target: 'REGISTRATION'
  },
  {
    fields: [
      createField('label', 'text', 0, { ar: 'اسم العنوان', en: 'Address label' }, false),
      createField('fullName', 'text', 1, { ar: 'الاسم الكامل', en: 'Full name' }, true),
      createField('phoneNumber', 'phone', 2, { ar: 'رقم الهاتف', en: 'Phone number' }, true),
      createField('city', 'text', 3, { ar: 'المدينة', en: 'City' }, true),
      createField('addressLine', 'text', 4, { ar: 'العنوان', en: 'Address line' }, true),
      createField('landmark', 'textarea', 5, { ar: 'علامة مميزة', en: 'Landmark' }, false)
    ],
    isActive: true,
    name: { ar: 'نموذج العنوان', en: 'Address form' },
    target: 'ADDRESS'
  }
];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function mergeLocalizedValue(
  fallback: LocalizedValue<string>,
  input: unknown
): LocalizedValue<string> {
  if (!isRecord(input)) {
    return fallback;
  }

  return {
    ar: typeof input.ar === 'string' ? input.ar : fallback.ar,
    en: typeof input.en === 'string' ? input.en : fallback.en
  };
}

export function mergeStoreBranding(input: unknown): StoreBranding {
  if (!isRecord(input)) {
    return defaultStoreBranding;
  }

  const logoInput = isRecord(input.logo) ? input.logo : {};

  return {
    logo: {
      alt: mergeLocalizedValue(defaultStoreBranding.logo.alt, logoInput.alt),
      imageUrl: typeof logoInput.imageUrl === 'string' ? logoInput.imageUrl : defaultStoreBranding.logo.imageUrl,
      mark: typeof logoInput.mark === 'string' && logoInput.mark.trim().length > 0 ? logoInput.mark : defaultStoreBranding.logo.mark
    },
    wordmark: mergeLocalizedValue(defaultStoreBranding.wordmark, input.wordmark)
  };
}

export function mergeStoreTheme(fallback: StoreTheme, input: unknown): StoreTheme {
  if (!isRecord(input)) {
    return fallback;
  }

  const paletteInput = isRecord(input.palette) ? input.palette : {};
  const fontStacksInput = isRecord(input.fontStacks) ? input.fontStacks : {};

  return {
    fontStacks: {
      body: typeof fontStacksInput.body === 'string' ? fontStacksInput.body : fallback.fontStacks.body,
      display: typeof fontStacksInput.display === 'string' ? fontStacksInput.display : fallback.fontStacks.display
    },
    name: typeof input.name === 'string' && input.name.trim().length > 0 ? input.name : fallback.name,
    palette: {
      accent: typeof paletteInput.accent === 'string' ? paletteInput.accent : fallback.palette.accent,
      accentSoft: typeof paletteInput.accentSoft === 'string' ? paletteInput.accentSoft : fallback.palette.accentSoft,
      border: typeof paletteInput.border === 'string' ? paletteInput.border : fallback.palette.border,
      canvas: typeof paletteInput.canvas === 'string' ? paletteInput.canvas : fallback.palette.canvas,
      foreground: typeof paletteInput.foreground === 'string' ? paletteInput.foreground : fallback.palette.foreground,
      muted: typeof paletteInput.muted === 'string' ? paletteInput.muted : fallback.palette.muted
    },
    radius: typeof input.radius === 'string' && input.radius.trim().length > 0 ? input.radius : fallback.radius
  };
}

export function mergeClientContent(input: unknown): ClientContentMap {
  const content = isRecord(input) ? input : {};
  const merged: ClientContentMap = {};

  for (const [key, fallback] of Object.entries(defaultClientContent)) {
    merged[key] = mergeLocalizedValue(fallback, content[key]);
  }

  for (const [key, value] of Object.entries(content)) {
    if (!merged[key] && isRecord(value)) {
      merged[key] = {
        ar: typeof value.ar === 'string' ? value.ar : '',
        en: typeof value.en === 'string' ? value.en : ''
      };
    }
  }

  return merged;
}

export function getClientText(
  content: ClientContentMap | undefined,
  key: string,
  locale: AppLocale,
  fallback?: LocalizedValue<string> | string
): string {
  const entry = content?.[key] ?? defaultClientContent[key];

  if (entry) {
    return entry[locale];
  }

  if (typeof fallback === 'string') {
    return fallback;
  }

  if (fallback) {
    return fallback[locale];
  }

  return key;
}
