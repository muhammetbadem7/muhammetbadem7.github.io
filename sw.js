/* MB.ONE service worker · sürüm 81cd975edefe · derlemede üretildi, elle düzenlemeyin. */
const __SW_VERSION__ = "81cd975edefe";
const __SW_PRECACHE__ = [{"url":"/assets/AccountSheet-BaUC-sSE.js","revision":"dd07b9aab3f9"},{"url":"/assets/AccountSheets-CR1DlaKK.js","revision":"cdfcc6aa550e"},{"url":"/assets/ActivityScreen-3zybM6DV.js","revision":"7a26389d3f69"},{"url":"/assets/AdminScreen-BfQ2HFui.js","revision":"29d31a1f3f74"},{"url":"/assets/AppSheets-eAmh35rV.js","revision":"b3732b0bbeb6"},{"url":"/assets/ApprovalSheet-CRV_OaR2.js","revision":"955971e2e1f4"},{"url":"/assets/AppsScreen-BiEBlej0.js","revision":"7204c8d3f489"},{"url":"/assets/AssistantScreen-C0BrMqm1.js","revision":"ef7aedefcba6"},{"url":"/assets/AutomationsScreen-BTxgT8rH.js","revision":"f9fbfcbfd714"},{"url":"/assets/BackupScreen-Bhuri0yh.js","revision":"7609803fd398"},{"url":"/assets/BarcodeScan-C9xM6Hil.js","revision":"298c4946e032"},{"url":"/assets/BrandMark-D5rzxbMf.js","revision":"d30d362de82f"},{"url":"/assets/BudgetParts-DV43sWD7.js","revision":"8b7f3f363bac"},{"url":"/assets/BudgetScreen-DkANwi1I.js","revision":"6f965404187c"},{"url":"/assets/BudgetSheet-Bh-0KOkv.js","revision":"86a1867d281b"},{"url":"/assets/BusinessScreen-B_M3sw78.js","revision":"410ce3afddfe"},{"url":"/assets/BusinessSheet-CXf86Lpd.js","revision":"3444dbf8a6cb"},{"url":"/assets/BusinessesScreen-N9Y7FDpb.js","revision":"a1991d82b869"},{"url":"/assets/CarryOverSheet-C9NkHkIh.js","revision":"6d6efee23ebf"},{"url":"/assets/CashFlowScreen-De-kipM2.js","revision":"12493656c747"},{"url":"/assets/ChannelIcon-CNSaNvFP.js","revision":"27efddc3446b"},{"url":"/assets/ChannelsSheet-CWpSYV4K.js","revision":"1cb33b0f73c5"},{"url":"/assets/CollectionSheet-BJfMWgSj.js","revision":"978386e86746"},{"url":"/assets/CommandPalette-D36s8QCK.js","revision":"ed0303b02d05"},{"url":"/assets/ComposeSheet-ZKogrfIF.js","revision":"af8b21759075"},{"url":"/assets/Composer-b6UXLSeQ.js","revision":"ea5b9e778b65"},{"url":"/assets/ConflictsSheet-C4fvLzTH.js","revision":"30820dcab7c6"},{"url":"/assets/ContactDetailScreen-CPP_okOO.js","revision":"dc43bfaf699d"},{"url":"/assets/ContactSheet-petRcbU6.js","revision":"6002e8668665"},{"url":"/assets/ContactsScreen-Bk5LTngC.js","revision":"55469f89753c"},{"url":"/assets/ContentSheet-CkVGSqUQ.js","revision":"af18739123df"},{"url":"/assets/ConvertSheet-YyaA4k0R.js","revision":"86e30ae07699"},{"url":"/assets/CsvExportSheet-BvcXY_TJ.js","revision":"d70dcab06203"},{"url":"/assets/DebtDetailScreen-DRJeAeh7.js","revision":"dc5dbc016c59"},{"url":"/assets/DebtSheet-JUdd8luR.js","revision":"f639772576c0"},{"url":"/assets/DebtsScreen-CKmwNCZZ.js","revision":"ae594541617b"},{"url":"/assets/DeleteAccountSheet-aoojsR4n.js","revision":"a0156d2ee47e"},{"url":"/assets/DocumentSheet-jOduk7nd.js","revision":"f05114870d3e"},{"url":"/assets/DocumentViewSheet-YCrDZKdJ.js","revision":"716174cf7c81"},{"url":"/assets/DocumentsScreen-C7c6kbpH.js","revision":"bdd87f1feece"},{"url":"/assets/DocumentsSection-Czt2W4ln.js","revision":"33987f23af5e"},{"url":"/assets/DragParts-DDOM49a5.js","revision":"42f1d5cc5275"},{"url":"/assets/EntryGrid-8VBOxnsX.js","revision":"6d58a709406e"},{"url":"/assets/EventComposerSheet-DDVrguB6.js","revision":"f0944923fc5f"},{"url":"/assets/ExportDataSheet-Cn2axCw2.js","revision":"3810581dea7f"},{"url":"/assets/FeedItemSheet-BwMGQ6Pl.js","revision":"3d93067c1521"},{"url":"/assets/FeedScreen-UMbdIlmj.js","revision":"907a9b01a204"},{"url":"/assets/FeedSettingsSheet-1hk-HdDQ.js","revision":"42cb556a4823"},{"url":"/assets/FeedbackSheet-Co4oOdfs.js","revision":"47af03ff7f76"},{"url":"/assets/FinanceScreen-iDpOFkNj.js","revision":"bce5510fea10"},{"url":"/assets/FocusGuard-DQg2ZbIH.js","revision":"20e4544e078d"},{"url":"/assets/FocusScreen-CE8knbFg.js","revision":"41198fc4ef77"},{"url":"/assets/FocusTaskSheet-CjWGqalr.js","revision":"128c0cecc1f2"},{"url":"/assets/Form-CsIQQNO9.js","revision":"f991065601b3"},{"url":"/assets/GoalSheets-DObe3Tpq.js","revision":"42d41904e179"},{"url":"/assets/GoalsScreen-Di_3RImk.js","revision":"581abc8690e8"},{"url":"/assets/HabitSheets-BkFFtF67.js","revision":"7f1d17a24f21"},{"url":"/assets/HabitsScreen-CUzxbLFX.js","revision":"57ef8314655d"},{"url":"/assets/HashtagSetSheet-D3FwEDdI.js","revision":"7c26408fd67a"},{"url":"/assets/HomeLayoutSheet-DkFxKZ6j.js","revision":"644ca2a098e6"},{"url":"/assets/Icon-CixZPbs9.js","revision":"7d24c78d1b9f"},{"url":"/assets/IcsExportSheet-BE1YzFdx.js","revision":"e3c1c5416ba4"},{"url":"/assets/IcsImportSheet-BwufEuhP.js","revision":"c9753e7ef420"},{"url":"/assets/IdeaDetailScreen-B7KZmoXg.js","revision":"02bc0493e455"},{"url":"/assets/IdeaSheet-DEFpU5jg.js","revision":"60b37878c7d2"},{"url":"/assets/IdeasScreen-7e0c4zv-.js","revision":"d09621e74004"},{"url":"/assets/ImportContactsSheet-CGRN8JPZ.js","revision":"78132c9a4115"},{"url":"/assets/ImportSheet-BIKeSzZ1.js","revision":"c8537e80e4d6"},{"url":"/assets/InfoRow-D3IIVqCh.js","revision":"5caa8496bb47"},{"url":"/assets/InstagramComments-BV4dTdIb.js","revision":"b1ec51971776"},{"url":"/assets/InstagramInboxSheet-TnqCVmPq.js","revision":"f3afdeafd893"},{"url":"/assets/IntegrationsScreen-B2TdhZme.js","revision":"44bd1d163c50"},{"url":"/assets/InteractionSheet-D052_oKa.js","revision":"65367b6fc63d"},{"url":"/assets/JournalScreen-BLuJM9G1.js","revision":"be510b66f15b"},{"url":"/assets/LandingScreen-C10hmc1H.css","revision":"997bdb45787e"},{"url":"/assets/LandingScreen-mn9WGPKo.js","revision":"7a2ca4320a95"},{"url":"/assets/Layout-DFyThen0.js","revision":"54e593238bf9"},{"url":"/assets/LinkConfirmSheet-D8WfQV4r.js","revision":"ed23e66c03cb"},{"url":"/assets/LinkSheet-Bt-OYwlb.js","revision":"58bb97539f3c"},{"url":"/assets/LinkedTasks-BMP9bwGu.js","revision":"41d51a98b789"},{"url":"/assets/MailScreen-oOGxtqhH.js","revision":"e2f9dcc3a436"},{"url":"/assets/MessagesScreen-D1Spmagf.js","revision":"5f91661e0967"},{"url":"/assets/MonthBars-C4X8e8vL.js","revision":"f0ce8b05b83c"},{"url":"/assets/MoveSheet-TXSQ6Xes.js","revision":"42b65e08a340"},{"url":"/assets/NavSheets-C92w-C3t.js","revision":"342d141751b1"},{"url":"/assets/NewPasswordSheet-BZYiEBlp.js","revision":"348f4c738519"},{"url":"/assets/NewsScreen-CIDIi4AE.js","revision":"6f022e189bd1"},{"url":"/assets/NoteComposerSheet-59SoeFP_.js","revision":"7d82f4959612"},{"url":"/assets/NotesScreen-D6tC7r1c.js","revision":"b00ea90d1c48"},{"url":"/assets/NotificationCenterSheet-CysuihXw.js","revision":"6bc373c3bca7"},{"url":"/assets/NotificationRunner-DBkeqYj0.js","revision":"89b95626c692"},{"url":"/assets/NotificationSettingsScreen-Bd7kFWtv.js","revision":"3346a576a7e7"},{"url":"/assets/Onboarding-DLfY2LeR.js","revision":"2a865b75203c"},{"url":"/assets/OnboardingSheet-D7gOIbmI.js","revision":"69d4208ef1b8"},{"url":"/assets/OrderSheet-UStrzrzJ.js","revision":"be869ad1c600"},{"url":"/assets/OrderViewSheet-D3ywDl0S.js","revision":"5b9dae25d343"},{"url":"/assets/OrdersScreen-DWTe3oZ4.js","revision":"173e4b7c10e5"},{"url":"/assets/PasskeysScreen-BtJ4B9tP.js","revision":"ce1d0979a919"},{"url":"/assets/PaymentSheet-DXVqaIJO.js","revision":"ea8fc2a59eba"},{"url":"/assets/PaymentSheet-v4wJKE0B.js","revision":"5f44cefafa7a"},{"url":"/assets/PersonLinkBanner-CgGnvC59.js","revision":"cee988e3f552"},{"url":"/assets/PlanParts-v8sOwhNa.js","revision":"a6be40bd8e5e"},{"url":"/assets/PlannerScreen-DJ2Ni0wl.js","revision":"59ecc0d8e4f5"},{"url":"/assets/PlannerSections-CX3CEK6m.js","revision":"00df667425a1"},{"url":"/assets/PlayerHost-B9-4dSx0.js","revision":"21a0b450f552"},{"url":"/assets/PlaylistSheet-BUiCcchp.js","revision":"185352a270ce"},{"url":"/assets/ProductSheet-DGwKj4ky.js","revision":"c41da4e7441d"},{"url":"/assets/ProductViewSheet-DiFho8Vd.js","revision":"df3c80106ec6"},{"url":"/assets/ProfileEditSheet-Dpr-C2uZ.js","revision":"61661b94fc40"},{"url":"/assets/ProfileScreen--d4aFYLn.js","revision":"6ceeae1273f6"},{"url":"/assets/ProfileSheet-oSL3kiTX.js","revision":"c72063f63275"},{"url":"/assets/ProfileSheets-Dfc7V2qM.js","revision":"e3fe8e694497"},{"url":"/assets/ProjectComposerSheet-CNjI2wvp.js","revision":"395506f42202"},{"url":"/assets/ProjectDetailScreen-DArlAHnh.js","revision":"595f3016b9c1"},{"url":"/assets/ProjectSections-Bjy7P3h0.js","revision":"b800e35589ca"},{"url":"/assets/ProjectsScreen-BiCa53P7.js","revision":"b7a94427dc43"},{"url":"/assets/QuickLink-CVMFHykX.js","revision":"baaaa657acde"},{"url":"/assets/QuoteScreen-CLT9wCCe.js","revision":"ea74a319ae7d"},{"url":"/assets/QuoteSheet-BFsBG5wz.js","revision":"6d90e4ee124d"},{"url":"/assets/QuotesScreen-DDgNwl85.js","revision":"134e36dabd89"},{"url":"/assets/ReceiptViewerSheet-BECIAjX4.js","revision":"26d8d39501dd"},{"url":"/assets/RegionSection-DfRAyKgp.js","revision":"9808fb32b76f"},{"url":"/assets/ReleaseNotesScreen-J42kHzZk.js","revision":"9e97bd0fb0d8"},{"url":"/assets/ReportScreen-GKPUWr_W.js","revision":"8a4f52b09d35"},{"url":"/assets/ReportsScreen-BduH5O0L.js","revision":"8c4f009bebee"},{"url":"/assets/RuleSheet-BNt23FzN.js","revision":"ba3a9971de7e"},{"url":"/assets/SaleSheets-gyFPs49G.js","revision":"3c8e6443846b"},{"url":"/assets/SalesSection-DxHMXX_K.js","revision":"9ef7cc22a00c"},{"url":"/assets/SavedScreen-BLNYQk8y.js","revision":"467ca82101e4"},{"url":"/assets/SavedSheet-DfBnD11Z.js","revision":"8a2c75541ce6"},{"url":"/assets/SavedViewSheet-CLAboHDJ.js","revision":"ff931f78a605"},{"url":"/assets/ScanSheet-tE5PBLWr.js","revision":"286d8031593a"},{"url":"/assets/ScheduleSheet-BV41v7Lb.js","revision":"e4247eda10ec"},{"url":"/assets/SchedulesScreen-DFwel3WK.js","revision":"e22aa160900f"},{"url":"/assets/SessionsSheet-BJJx0aBf.js","revision":"d295ab286c17"},{"url":"/assets/ShortcutsSheet-BOUltIS2.js","revision":"a448c3f1ea23"},{"url":"/assets/ShortsScreen-CUTlb5kO.js","revision":"84e67394b66c"},{"url":"/assets/ShortsSettingsSheet-D4UX8hTm.js","revision":"fadc574b101d"},{"url":"/assets/SidebarEditSheet-mFSsTv-z.js","revision":"3f929887c19b"},{"url":"/assets/SignInSheet-BucZYze0.js","revision":"f06487a50c71"},{"url":"/assets/SiteDetailScreen-CvREHvSW.js","revision":"ad567ab54de9"},{"url":"/assets/SiteMark-CHnjniwt.js","revision":"bd50af925000"},{"url":"/assets/SiteSheet-Omb94L1t.js","revision":"184f589d83e8"},{"url":"/assets/SitesScreen-Oi0nMmd-.js","revision":"12e3431e1095"},{"url":"/assets/SocialScreen-DzK8CG3p.js","revision":"3e09b1e207d3"},{"url":"/assets/SocialStudioScreen-Cv0qms4p.js","revision":"790ea94868aa"},{"url":"/assets/Sortable-Bw7YbvYZ.js","revision":"a2f0656dbffe"},{"url":"/assets/SourceSheet-Do7AViMi.js","revision":"dd5b38a2b15d"},{"url":"/assets/SourcesScreen-o4Cg3QEE.js","revision":"7af68bc706c1"},{"url":"/assets/StagesSheet-MiOZtuCc.js","revision":"f0c0533587cb"},{"url":"/assets/StockScreen-DnYdIBBs.js","revision":"f42a1d4916fa"},{"url":"/assets/SubscriptionsScreen-Bryn6lGX.js","revision":"e66127074bff"},{"url":"/assets/SystemSheets-Chnxtr0t.js","revision":"9944f64828a2"},{"url":"/assets/TargetSheet-D7czxvZ7.js","revision":"cfdec7beec5a"},{"url":"/assets/TargetsScreen-2VLOM-RI.js","revision":"ebd5b6a764d1"},{"url":"/assets/TaskComposerSheet-B5oOpwRE.js","revision":"0406be15f43b"},{"url":"/assets/TelegramBotSheet-BaHJWEOt.js","revision":"bc5de200c935"},{"url":"/assets/TelegramConnectSheet-BMZE_CVs.js","revision":"21f84f6f1f12"},{"url":"/assets/TelegramInboxSheet-B-URcRhY.js","revision":"39a5bf17cab1"},{"url":"/assets/TelegramShareSheet-B0n8wVz2.js","revision":"0456557263f7"},{"url":"/assets/TemplatesSheet-BkV7ITD_.js","revision":"939c9c98cccf"},{"url":"/assets/TransactionSheet-D3UkrXtx.js","revision":"9080a46a498c"},{"url":"/assets/TransactionsScreen-ivHXmKzL.js","revision":"0b4b4d64ea8b"},{"url":"/assets/TrashScreen-B7c3895T.js","revision":"4de62263392c"},{"url":"/assets/UnreadBadge-CTyOAC0z.js","revision":"7cbe70eba1f1"},{"url":"/assets/VersionSheet-KiK7b3UY.js","revision":"01d521c13393"},{"url":"/assets/VideoScreen-7xOnsLp3.js","revision":"6f20a4acbf85"},{"url":"/assets/VideoSheet-DHPzliN2.js","revision":"f26c4ca6b625"},{"url":"/assets/WeatherCard-CErBp_vK.css","revision":"70848f09b088"},{"url":"/assets/WeatherCard-DZhigOJp.js","revision":"311f5017508a"},{"url":"/assets/WorkHoursSheet-D3oMkRhH.js","revision":"9d2432919af9"},{"url":"/assets/WorkspaceChips-C8A69dIF.js","revision":"d26b2e150ccb"},{"url":"/assets/WorkspaceSheets-Dc31EVtG.js","revision":"7221e1780730"},{"url":"/assets/YouTubeScreen-DInTi3pT.js","revision":"ffdce4900d41"},{"url":"/assets/actions-BXfNhpYS.js","revision":"6c0d157c906a"},{"url":"/assets/actions-BZvragz3.js","revision":"44412df805fa"},{"url":"/assets/actions-C-OF8Oy8.js","revision":"c088fedbf963"},{"url":"/assets/actions-D9t_Zx6k.js","revision":"744f03fa5674"},{"url":"/assets/actions-DKNngdgI.js","revision":"7b14f2dc8fb4"},{"url":"/assets/actions-DU2-s_BV.js","revision":"4f12469a1139"},{"url":"/assets/actions-DgaE6szr.js","revision":"c901a201f0c7"},{"url":"/assets/actions-FSKr8_RT.js","revision":"a42fc89451c6"},{"url":"/assets/actions-fu3HNX-J.js","revision":"1abbf9c9ea6b"},{"url":"/assets/api-DAYDp10J.js","revision":"11dcfe495cf4"},{"url":"/assets/avatar-CYOfxj3W.js","revision":"1c54d9f90bd6"},{"url":"/assets/barcode-DAg8Zty3.js","revision":"21c0af18dd83"},{"url":"/assets/calendarLink-A9dnPRWQ.js","revision":"172861390e78"},{"url":"/assets/categories-VHvXYY4B.js","revision":"65359eef84c5"},{"url":"/assets/chartColors-EVoyWEvM.js","revision":"ad5f2cfb028a"},{"url":"/assets/chrome-dark-DinbCNkn.webp","revision":"57aae9e6d34e"},{"url":"/assets/chrome-dark-small-BOqI5C8R.webp","revision":"101946d49a6e"},{"url":"/assets/chrome-light-BKfMuNsq.webp","revision":"57a4fe906be0"},{"url":"/assets/chrome-light-small-Cis3ZJHD.webp","revision":"be9c64400aa7"},{"url":"/assets/clipboard-CLEkIKPe.js","revision":"1d2432cff68d"},{"url":"/assets/config-sXruYVce.js","revision":"aed0075dcaed"},{"url":"/assets/controller-ClFg1CJK.js","revision":"0ba0752ac469"},{"url":"/assets/csv-DUmYk27l.js","revision":"440ae6e0bea7"},{"url":"/assets/cx-hZG6twJP.js","revision":"c1459af0a085"},{"url":"/assets/dates-BEYwZ9wN.js","revision":"be69af4b8101"},{"url":"/assets/db-DZyiIMeK.js","revision":"0598a1e32ca3"},{"url":"/assets/deleteAccount-Dl_ETrj1.js","revision":"a907e8bc1888"},{"url":"/assets/device-DYsJNWOv.js","revision":"54bc6f0e68b4"},{"url":"/assets/engine-BUiB3SUx.js","revision":"0d8b3436a66d"},{"url":"/assets/files-_s8xiXBQ.js","revision":"33905235b23d"},{"url":"/assets/financeOverview-CrnLf34l.js","revision":"94a299798c97"},{"url":"/assets/flow-BAGikOrp.js","revision":"3cb0a601fa5b"},{"url":"/assets/focus-szKKYZpT.js","revision":"4248f9175513"},{"url":"/assets/fold-BAtyCwTs.js","revision":"2dcf7b4631ca"},{"url":"/assets/fold-DIWrCe6e.js","revision":"d847af53dd36"},{"url":"/assets/format-KN7khZ-b.js","revision":"c56e53c4eb88"},{"url":"/assets/go-Dm42lezW.js","revision":"3da0b051ff38"},{"url":"/assets/habits-BamyP9_O.js","revision":"99a5ee424828"},{"url":"/assets/haptics-_zrHyuQV.js","revision":"429fed2442aa"},{"url":"/assets/hashtags-YFQ85Tcl.js","revision":"a38e506ed1a4"},{"url":"/assets/hooks-DHghqsNi.js","revision":"89eb10de7bd2"},{"url":"/assets/icons-CG0i46_D.js","revision":"9d93489aeb87"},{"url":"/assets/icsExport-S_4JK4mc.js","revision":"73f9b66ea871"},{"url":"/assets/index-CgU78Fck.css","revision":"1d6aaca9d4ce"},{"url":"/assets/index-iQtHn7H_.js","revision":"db65752d2aed"},{"url":"/assets/keyboard-DCS1UoYM.js","revision":"04bfa7cacfe8"},{"url":"/assets/lastSync-DjvL3_Ws.js","revision":"0a2ea6eed51b"},{"url":"/assets/ledger-ZP6oB3lE.js","revision":"ee9099d17929"},{"url":"/assets/links-CXdzpswE.js","revision":"e15657763898"},{"url":"/assets/logic-5HrpA2bu.js","revision":"a0994c3d4c81"},{"url":"/assets/logic-BCFb_2ZU.js","revision":"d6e612537915"},{"url":"/assets/logic-BVwNnb2s.js","revision":"1ffb0e1c779d"},{"url":"/assets/logic-CLbRPcf-.js","revision":"9ddbac070703"},{"url":"/assets/logic-CMChfyLE.js","revision":"bce1bb6f42b4"},{"url":"/assets/logic-COy8G24e.js","revision":"74e6f6f50778"},{"url":"/assets/logic-DBtdRbk1.js","revision":"6d61aa9d9898"},{"url":"/assets/logic-DK3MjSi6.js","revision":"2bf033cf4771"},{"url":"/assets/logic-DL3-sYfu.js","revision":"7f76a4134262"},{"url":"/assets/logic-WruA2fMc.js","revision":"4bc27d391d62"},{"url":"/assets/logo-D9kas1nh.js","revision":"82605ca65f61"},{"url":"/assets/module-BVhBFmRU.js","revision":"7d9184059f96"},{"url":"/assets/money-B7X6W_fk.js","revision":"656f136d4dcd"},{"url":"/assets/oauth-H_GJX0Kz.js","revision":"4c89b7addd4a"},{"url":"/assets/ocr-CohbRWDK.js","revision":"3083301154c0"},{"url":"/assets/parse-DyzJ9SpU.js","revision":"f607a0afee0c"},{"url":"/assets/parts-BagPBscc.js","revision":"2be69427d316"},{"url":"/assets/parts-BtrkeZoX.js","revision":"ae66eb411142"},{"url":"/assets/parts-C3NJFzue.js","revision":"71d9fc35a788"},{"url":"/assets/parts-CWLnOW3d.js","revision":"3d5fe3234954"},{"url":"/assets/parts-Cj1Cchfw.js","revision":"0c4f56fa0288"},{"url":"/assets/parts-D6D-87Pq.js","revision":"8b984a123262"},{"url":"/assets/parts-DHE5gj9d.js","revision":"d9c2aff69e09"},{"url":"/assets/parts-PFwA4YgD.js","revision":"04b37c5cee41"},{"url":"/assets/parts-nZlaobWW.js","revision":"59bfc786bdcf"},{"url":"/assets/parts-xhLNScmf.js","revision":"beb7d2e23554"},{"url":"/assets/pdf-BMIKG3OA.js","revision":"eb7f996d5054"},{"url":"/assets/pdfLogo-DlnwLMYW.js","revision":"8235e88261d2"},{"url":"/assets/people-BWsnLg3p.js","revision":"2d4a9f097f01"},{"url":"/assets/period-Bihcb5K9.js","revision":"efc9c40446af"},{"url":"/assets/pipeline-CDrKZYQE.js","revision":"fa7ebcda0ca0"},{"url":"/assets/platform-C3mlilLa.js","revision":"029b844ac190"},{"url":"/assets/pointerDrag-GuuCBSn0.js","revision":"73575a915e81"},{"url":"/assets/preload-helper-DdBB-4Xk.js","revision":"62071cf06e38"},{"url":"/assets/profile-cqAcUB84.js","revision":"478cf2cc743c"},{"url":"/assets/react-DN_YpDKP.js","revision":"6561a622eb2e"},{"url":"/assets/repos-tZ5-CwHn.js","revision":"4bd4fa37e81a"},{"url":"/assets/rolldown-runtime-DUjHZjTj.js","revision":"b8832fddfbc0"},{"url":"/assets/router-C9y29fCu.js","revision":"b7cb999b381f"},{"url":"/assets/sales-DTtmbf5Y.js","revision":"ddd96d20e931"},{"url":"/assets/sales-Gvbonnuj.js","revision":"fac989981147"},{"url":"/assets/seed-BYzOIuMP.js","revision":"12143283675a"},{"url":"/assets/selectors-SJPTAN_X.js","revision":"d5cbccd29deb"},{"url":"/assets/selectors-d1BE1npg.js","revision":"e591c8799cc6"},{"url":"/assets/settings-B3JmbCs3.js","revision":"a1550fcfd65e"},{"url":"/assets/share-By81E2CN.js","revision":"46ed6047cf29"},{"url":"/assets/sheets-Bs9iboyK.js","revision":"541e8a1fe2f6"},{"url":"/assets/social-Up-hzG2U.js","revision":"3d0efacbb262"},{"url":"/assets/sources-DRPo9V0P.js","revision":"2bf139634c8a"},{"url":"/assets/stageNames-DDnn0rfW.js","revision":"1649376e87d9"},{"url":"/assets/states-BXWcj5K5.js","revision":"ca83242c4334"},{"url":"/assets/store-CBlYnCtD.js","revision":"d011e6f4b5cc"},{"url":"/assets/store-CgGmNdWQ.js","revision":"7a42aab56c21"},{"url":"/assets/studentCards-C0Y-XxiT.js","revision":"7a1a4f59df9d"},{"url":"/assets/supabase-1zhK-TRt.js","revision":"df128fa293ff"},{"url":"/assets/system-BFjuGn2o.js","revision":"91f59e8191c0"},{"url":"/assets/tags-fErpMoeP.js","revision":"1f1161d7c3ef"},{"url":"/assets/tiHero-BQA3mZbG.js","revision":"27860a7880b2"},{"url":"/assets/toasts-BNKHT5ZP.js","revision":"1737852d1aef"},{"url":"/assets/trash-DO0ZDG2A.js","revision":"7ba63a68b808"},{"url":"/assets/types-YJn3AdNQ.js","revision":"7a9368d8a72c"},{"url":"/assets/ui-CZ9RGwp7.js","revision":"b6a3f26713c2"},{"url":"/assets/useCaptcha-CbJajKD1.js","revision":"134f83e610ca"},{"url":"/assets/useInstagram-sGnHSx14.js","revision":"3e1312730f8a"},{"url":"/assets/useLinks-BcqGBB4W.js","revision":"f0317d9d4436"},{"url":"/assets/useMediaQuery-B-asTwie.js","revision":"9cc1443f143c"},{"url":"/assets/useProgressiveCount-CSAWFELh.js","revision":"100487623728"},{"url":"/assets/useTelegram-Cijq392W.js","revision":"b8343d66b1fe"},{"url":"/assets/validate-Bu1Djw9X.js","revision":"3c65ddc4f68c"},{"url":"/assets/vendor-exKiCKfO.js","revision":"51cab996da25"},{"url":"/assets/workspaces-CxKe5M4z.js","revision":"d7124338c39e"},{"url":"/assets/xlsx-sKC2dIMq.js","revision":"6e0e7e993712"},{"url":"/assets/youtube-Bti5T1CL.js","revision":"dc6dd5605efc"},{"url":"/boot.js","revision":"ad67d56183a1"},{"url":"/favicon.svg","revision":"6d5ec3d46387"},{"url":"/fonts/Inter-Regular.ttf","revision":"0600a5c1a81c"},{"url":"/fonts/Inter-SemiBold.ttf","revision":"2a4693dcec61"},{"url":"/fonts/OFL.txt","revision":"5b9321a4298c"},{"url":"/gizlilik.html","revision":"33623ed20b72"},{"url":"/gmail-donus.html","revision":"e34276548da5"},{"url":"/gmail-donus.js","revision":"ebab465cbf9a"},{"url":"/icons/apple-touch-icon.png","revision":"ab39133e0a25"},{"url":"/icons/favicon-32.png","revision":"662595549a4e"},{"url":"/icons/icon-192.png","revision":"7ba9b495fdec"},{"url":"/icons/icon-512.png","revision":"5cb9f0ec9e2f"},{"url":"/icons/icon-maskable-192.png","revision":"269306e181ff"},{"url":"/icons/icon-maskable-512.png","revision":"8c579a0a6382"},{"url":"/","revision":"6ca867effdf9"},{"url":"/kosullar.html","revision":"e302ae620477"},{"url":"/manifest.webmanifest","revision":"b1cc93808d71"},{"url":"/youtube-donus.html","revision":"5835d08057c7"},{"url":"/youtube-donus.js","revision":"0043015fca96"}];
const VERSION = __SW_VERSION__;
const PREFIX = "mbone";
const PRECACHE = `${PREFIX}-precache-${VERSION}`;
const RUNTIME = `${PREFIX}-runtime-v1`;
/** Fiş okuyucunun dosyaları (ilk kullanımda indirilir, adresleri sürümlü: /ocr/v7/…); kırpılmaz */
const OCR_CACHE = `${PREFIX}-ocr-v7`;
const MANIFEST_KEY = "/__mbone-precache-manifest";
const SHELL_URL = "/";
const RUNTIME_MAX_ENTRIES = 60;
const RUNTIME_DESTINATIONS = new Set([
	"image",
	"font",
	"style",
	"script"
]);
/**
* Önbellek eşleştirmesinde Vary başlığı yok sayılır: sunucular "Vary: Origin" gönderebilir ve modül
* betiklerinin isteği farklı başlıklar taşıyabilir; o zaman önbellekteki dosya bulunamaz, uygulama
* çevrimdışı açılmaz ve güncelleme anında eski dosyalar ağdan istenir.
*/
const MATCH = { ignoreVary: true };
/**
* Önbelleğe konacak yanıtı temizler: yönlendirilmiş yanıtlar gezinmede kullanılamaz (Safari/Chrome hata
* verir) ve "Vary" başlığı eşleşmeyi bozabilir ("Vary: *" ise cache.put hata verir).
*/
async function storable(response) {
	if (!response.redirected && !response.headers.has("vary")) return response;
	const headers = new Headers(response.headers);
	headers.delete("vary");
	const body = await response.blob();
	return new Response(body, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
}
async function readPreviousManifest(cache) {
	try {
		const response = await cache.match(MANIFEST_KEY, MATCH);
		return response ? await response.json() : {};
	} catch {
		return {};
	}
}
async function precache() {
	const cache = await caches.open(PRECACHE);
	const previousName = (await caches.keys()).find((name) => name.startsWith(`${PREFIX}-precache-`) && name !== PRECACHE);
	const previous = previousName ? await caches.open(previousName) : undefined;
	const previousManifest = previous ? await readPreviousManifest(previous) : {};
	await Promise.all(__SW_PRECACHE__.map(async ({ url, revision }) => {
		if (previous && previousManifest[url] === revision) {
			const reused = await previous.match(url, MATCH);
			if (reused) {
				await cache.put(url, reused);
				return;
			}
		}
		const response = await fetch(new Request(url, {
			cache: "reload",
			credentials: "same-origin"
		}));
		if (!response.ok) throw new Error(`Önbelleğe alınamadı: ${url} (${response.status})`);
		// Yarım kalmış bir yayında eksik dosya için sunucu index.html döndürebilir: betik yerine HTML
		// önbelleğe alınmasın; kurulum başarısız olur ve önceki sürüm çalışmayı sürdürür.
		const type = response.headers.get("content-type") ?? "";
		if (/\.(js|css)$/.test(url) && type.includes("text/html")) {
			throw new Error(`Beklenmeyen içerik: ${url} (${type})`);
		}
		await cache.put(url, await storable(response));
	}));
	const manifest = Object.fromEntries(__SW_PRECACHE__.map(({ url, revision }) => [url, revision]));
	await cache.put(MANIFEST_KEY, new Response(JSON.stringify(manifest), { headers: { "content-type": "application/json" } }));
}
async function removeOldCaches() {
	const names = await caches.keys();
	await Promise.all(names.filter((name) => name.startsWith(`${PREFIX}-precache-`) && name !== PRECACHE).map((name) => caches.delete(name)));
}
async function trimRuntimeCache() {
	const cache = await caches.open(RUNTIME);
	const keys = await cache.keys();
	const excess = keys.length - RUNTIME_MAX_ENTRIES;
	if (excess > 0) await Promise.all(keys.slice(0, excess).map((key) => cache.delete(key)));
}
/** Uygulama kabuğu dışındaki HTML belgesi mi (ör. gizlilik politikası) */
function isDocumentPage(pathname) {
	return pathname.endsWith(".html") && pathname !== "/index.html";
}
async function handleNavigation(request) {
	const cache = await caches.open(PRECACHE);
	const shell = await cache.match(SHELL_URL, MATCH);
	if (shell) return shell;
	try {
		return await fetch(request);
	} catch {
		return new Response("<!doctype html><meta charset=\"utf-8\"><title>MB.ONE</title><p>Çevrimdışısınız ve uygulama henüz önbelleğe alınmadı.</p>", {
			status: 503,
			headers: { "content-type": "text/html; charset=utf-8" }
		});
	}
}
/** Fiş okuyucu: önce önbellek; yoksa indirip saklar (sonraki okumalar internetsiz çalışır) */
async function handleOcr(request) {
	const cache = await caches.open(OCR_CACHE);
	const cached = await cache.match(request, MATCH);
	if (cached) return cached;
	const response = await fetch(request);
	if (response.ok && response.type === "basic") await cache.put(request, response.clone());
	return response;
}
async function handleAsset(request) {
	const precached = await caches.match(request, {
		...MATCH,
		cacheName: PRECACHE
	});
	if (precached) return precached;
	// Adında içerik özeti olan dosyalar hiç değişmez: başka (önceki sürümün) önbelleğinde varsa oradan ver.
	if (new URL(request.url).pathname.startsWith("/assets/")) {
		const anywhere = await caches.match(request, MATCH);
		if (anywhere) return anywhere;
	}
	const runtime = await caches.open(RUNTIME);
	try {
		const response = await fetch(request);
		if (response.ok && response.type === "basic" && RUNTIME_DESTINATIONS.has(request.destination)) {
			await runtime.put(request, await storable(response.clone()));
			void trimRuntimeCache();
		}
		return response;
	} catch (error) {
		const fallback = await runtime.match(request, MATCH);
		if (fallback) return fallback;
		throw error;
	}
}
self.addEventListener("install", (event) => {
	event.waitUntil(precache());
});
self.addEventListener("activate", (event) => {
	event.waitUntil(removeOldCaches().then(() => self.clients.claim()));
});
self.addEventListener("fetch", (event) => {
	const { request } = event;
	if (request.method !== "GET") return;
	const url = new URL(request.url);
	if (url.origin !== self.location.origin) return;
	if (url.pathname.startsWith("/api/")) return;
	if (url.pathname === "/sw.js") return;
	if (url.pathname.startsWith("/ocr/")) {
		event.respondWith(handleOcr(request));
		return;
	}
	// Uygulamanın yolları .html ile bitmez: /gizlilik.html gibi ayrı belgeler kendi dosyalarıyla açılır, kabukla değil
	if (request.mode === "navigate" && !isDocumentPage(url.pathname)) {
		event.respondWith(handleNavigation(request));
		return;
	}
	event.respondWith(handleAsset(request));
});
self.addEventListener("message", (event) => {
	const data = event.data;
	if (data?.type === "SKIP_WAITING") {
		void self.skipWaiting();
	} else if (data?.type === "GET_VERSION") {
		event.ports[0]?.postMessage({ version: VERSION });
	}
});
/**
* Web Push: sunucunun (Edge Function "mbone-worker") gönderdiği şifreli ileti tarayıcıda çözülmüş gelir.
* Her push bir bildirim olarak gösterilmelidir (iOS bunu şart koşar). İçerik sunucuda kilit ekranı tercihine
* göre hazırlanır (tutar ve ad gizli olabilir).
*/
self.addEventListener("push", (event) => {
	let payload = {};
	try {
		payload = event.data?.json() ?? {};
	} catch {}
	const title = typeof payload.title === "string" && payload.title ? payload.title : "MB.ONE";
	const url = typeof payload.url === "string" && payload.url.startsWith("/") && !payload.url.startsWith("//") ? payload.url : "/";
	event.waitUntil(self.registration.showNotification(title, {
		body: typeof payload.body === "string" ? payload.body : "Yeni bildirim var.",
		tag: typeof payload.tag === "string" ? payload.tag : undefined,
		icon: "/icons/icon-192.png",
		badge: "/icons/icon-192.png",
		data: { url }
	}));
});
/**
* Bildirime dokunulunca: açık bir MB.ONE penceresi varsa öne getirilir ve uygulamaya ilgili sayfayı açması söylenir
* (sayfa yeniden yüklenmez); yoksa uygulama o sayfayla açılır. Yalnız uygulamanın kendi sayfalarına gidilir.
*/
self.addEventListener("notificationclick", (event) => {
	event.notification.close();
	const data = event.notification.data;
	const path = typeof data?.url === "string" && data.url.startsWith("/") && !data.url.startsWith("//") ? data.url : "/";
	event.waitUntil((async () => {
		const windows = await self.clients.matchAll({
			type: "window",
			includeUncontrolled: true
		});
		const client = windows.find((item) => new URL(item.url).origin === self.location.origin);
		if (client) {
			await client.focus();
			client.postMessage({
				type: "OPEN_URL",
				url: path
			});
			return;
		}
		await self.clients.openWindow(path);
	})());
});
