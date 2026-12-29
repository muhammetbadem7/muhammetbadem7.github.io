/* MB.ONE service worker · sürüm 5f249de34c75 · derlemede üretildi, elle düzenlemeyin. */
const __SW_VERSION__ = "5f249de34c75";
const __SW_PRECACHE__ = [{"url":"/assets/AccountSheet-C7nyGfQX.js","revision":"bfa8c6fe8d54"},{"url":"/assets/AccountSheets-BYusoZVl.js","revision":"6e611bda8adf"},{"url":"/assets/ActivityScreen-DFZR4p1o.js","revision":"4e95c859fc68"},{"url":"/assets/AdminScreen-Cu99rUEq.js","revision":"d0cc8e00acfe"},{"url":"/assets/AppSheets-Deh2r71R.js","revision":"be864982b93f"},{"url":"/assets/ApplicationsScreen-B8pMmu5g.css","revision":"590ba0d3cfb7"},{"url":"/assets/ApplicationsScreen-Dz9JJep_.js","revision":"b8f5c211b829"},{"url":"/assets/ApprovalSheet-DLqBTz1Z.js","revision":"0e5e0e8c83b1"},{"url":"/assets/AppsScreen-Cdh-_Q0h.js","revision":"6852dc958789"},{"url":"/assets/AssistantScreen-5YP7HNh6.js","revision":"118ab73ea7f7"},{"url":"/assets/AssistantScreen-DG0gcx-8.css","revision":"f8310fcc9bc1"},{"url":"/assets/AutomationsScreen-B1xUWhEJ.js","revision":"3b828ad36f12"},{"url":"/assets/BackupScreen-B1zGIrXa.js","revision":"9d238861e93e"},{"url":"/assets/BarcodeScan-Dz3SePoj.js","revision":"05053da43d7d"},{"url":"/assets/BatchScanSheet-G11plYKE.js","revision":"e5c3f6af558d"},{"url":"/assets/BrandMark-CfxAe96U.js","revision":"04ef12dcc7f1"},{"url":"/assets/BudgetParts-CqNPrn76.js","revision":"344b5452b499"},{"url":"/assets/BudgetScreen-DgMwnbEU.js","revision":"d4d54d763ce8"},{"url":"/assets/BudgetSheet-BNEsdgiL.js","revision":"6da37c3a9a8a"},{"url":"/assets/BusinessScreen-CSU87nuN.js","revision":"8d43f0acd9a2"},{"url":"/assets/BusinessSheet-DlDk3X-3.js","revision":"2c034d9ca310"},{"url":"/assets/BusinessesScreen-BryQCKOD.js","revision":"c96640e5f623"},{"url":"/assets/CarryOverSheet-DTjyTMtJ.js","revision":"2a60b179bf75"},{"url":"/assets/CashFlowScreen-CYqxuc5r.js","revision":"9c87288a8055"},{"url":"/assets/CenterNav-DDErr-rc.js","revision":"4917748e532b"},{"url":"/assets/ChannelIcon-CsAWpVwk.js","revision":"49bf75da7a5e"},{"url":"/assets/ChannelsSheet-DH4cKszj.js","revision":"0141d8511982"},{"url":"/assets/CollectionSheet-DlLX4RkN.js","revision":"abb6501ebb47"},{"url":"/assets/CommandPalette-DciItGpv.js","revision":"b7c596564ace"},{"url":"/assets/ComposeSheet-CmY7SPaI.js","revision":"6c331d2462ef"},{"url":"/assets/Composer-9AbM1W2d.js","revision":"e0f8682a147e"},{"url":"/assets/ConflictsSheet-DNLh6Ll8.js","revision":"fd67dea5df32"},{"url":"/assets/ContactDetailScreen-D8jRqi7p.js","revision":"58118dabd570"},{"url":"/assets/ContactSheet-Bw4cAGas.js","revision":"9b23925a966e"},{"url":"/assets/ContactsScreen-BdnqnKVc.js","revision":"f1a2477badd3"},{"url":"/assets/ContentSheet-BrUxWmvU.js","revision":"5e88675eddde"},{"url":"/assets/ConvertSheet-D4TqX3sB.js","revision":"4f2ae3240ce4"},{"url":"/assets/CsvExportSheet-BwmwEizb.js","revision":"50296e95a4d4"},{"url":"/assets/DebtDetailScreen-T8P9810Y.js","revision":"e0b23ec3878f"},{"url":"/assets/DebtSheet-cYGmN5rP.js","revision":"1b7144c159e5"},{"url":"/assets/DebtsScreen-DIYeLdYG.js","revision":"4e548ada9a31"},{"url":"/assets/DeleteAccountSheet-DY50gZxV.js","revision":"de5e1d9572e9"},{"url":"/assets/DocumentSheet-CEgPLLlb.js","revision":"cefb083acd1a"},{"url":"/assets/DocumentViewSheet-BQfHKHZ5.js","revision":"f56c22606b1f"},{"url":"/assets/DocumentsScreen-CIP7QDof.js","revision":"26759cb1f346"},{"url":"/assets/DocumentsSection-kMq9dDzs.js","revision":"795eeb118302"},{"url":"/assets/DragParts-Bipw0a23.js","revision":"d4085fda7791"},{"url":"/assets/EntryGrid-DoJ7hQYO.js","revision":"ff9a2fa167b1"},{"url":"/assets/EventComposerSheet-Bo3yuesU.js","revision":"4a0fd361f7e2"},{"url":"/assets/ExploreActions-CmRQrZuY.js","revision":"6ac77ac119c0"},{"url":"/assets/ExportDataSheet-DybMv57C.js","revision":"6fa8c194378f"},{"url":"/assets/FeedItemSheet-VmI8ZIub.js","revision":"d05bfb54cc38"},{"url":"/assets/FeedScreen-ngc9iouO.js","revision":"3a4594ba3d23"},{"url":"/assets/FeedSettingsSheet-BcsRbAeF.js","revision":"c7f19258f06c"},{"url":"/assets/FeedbackSheet-CTX4Lpxv.js","revision":"0541d6186468"},{"url":"/assets/FiltersSheet-DGXSlNEN.js","revision":"f7917398d7ba"},{"url":"/assets/FinanceScreen-D-jmXyU3.js","revision":"85f1e92576dc"},{"url":"/assets/FocusGuard-BBN1MOQj.js","revision":"88d29e47c6eb"},{"url":"/assets/FocusScreen-AinHngSL.js","revision":"ba25a3fc82cc"},{"url":"/assets/FocusTaskSheet-DfyfpgW_.js","revision":"3a32852a54a2"},{"url":"/assets/Form-BSD4E2vF.js","revision":"4a0fb2779809"},{"url":"/assets/GoalSheets-1yf20Spj.js","revision":"e299c308bc93"},{"url":"/assets/GoalsScreen-CJwfr8ON.js","revision":"013329a9a7b3"},{"url":"/assets/HabitSheets-DCGAxTYf.js","revision":"9573cec39604"},{"url":"/assets/HabitsScreen-BrKtAJK9.js","revision":"16ba723bb54c"},{"url":"/assets/HashtagSetSheet-jvyCjwiT.js","revision":"21f6d46681b3"},{"url":"/assets/HomeLayoutSheet-Qc0HIkH9.js","revision":"cac11fc6bc2e"},{"url":"/assets/Icon-CixZPbs9.js","revision":"7d24c78d1b9f"},{"url":"/assets/IcsExportSheet-CAmBB9dF.js","revision":"e1ec21007fcc"},{"url":"/assets/IcsImportSheet-DUh-cd4F.js","revision":"84e898576d91"},{"url":"/assets/IdeaDetailScreen-B8Rw6kv7.js","revision":"f906a3b5cf60"},{"url":"/assets/IdeaSheet-Kzugw5IW.js","revision":"8c4d57b151c8"},{"url":"/assets/IdeasScreen-0_wusCij.js","revision":"4e7e38b5b9db"},{"url":"/assets/ImportContactsSheet-B7SzG0iB.js","revision":"bf8e3aca3dbc"},{"url":"/assets/ImportSheet-Cx_EyzYW.js","revision":"8743c34627d8"},{"url":"/assets/InfoRow-BBunL3xt.js","revision":"dab0a6c72116"},{"url":"/assets/InstagramComments-kWBK-i2d.js","revision":"c759f18cb4a6"},{"url":"/assets/InstagramInboxSheet-Cmhhxg1z.js","revision":"f86979b91834"},{"url":"/assets/IntegrationsScreen-Duw8NQF6.js","revision":"25a45cc7dc0f"},{"url":"/assets/InteractionSheet-BH7ubBzv.js","revision":"5c258e8078e9"},{"url":"/assets/JournalScreen-f25gFxrR.js","revision":"c663e9f00200"},{"url":"/assets/LandingScreen-B7r1bmBX.js","revision":"8ae92d1582f6"},{"url":"/assets/LandingScreen-BE_lMhFQ.css","revision":"d36fb8a743cd"},{"url":"/assets/Layout-cki-xng8.js","revision":"64431e2b2697"},{"url":"/assets/LinkConfirmSheet-C2nii07C.js","revision":"c754d3275ed3"},{"url":"/assets/LinkSheet-GxL5Mrk7.js","revision":"0344ee0d781d"},{"url":"/assets/LinkedTasks-DsfB6W-J.js","revision":"a7e6829f2dc0"},{"url":"/assets/MailCheckSheet-8fc_wy27.js","revision":"14723625bd0c"},{"url":"/assets/MailNotifier-BhVkx2n8.js","revision":"10996dddd448"},{"url":"/assets/MailScreen-B55TjtIz.js","revision":"6cb2b709b474"},{"url":"/assets/MessagesScreen-DJuvK9Es.js","revision":"765a3d8aa119"},{"url":"/assets/MessagesScreen-r1fw6XAo.css","revision":"c262365259aa"},{"url":"/assets/MonthBars-C4X8e8vL.js","revision":"f0ce8b05b83c"},{"url":"/assets/MoveSheet-6uDyaBKh.js","revision":"fe102a1547bc"},{"url":"/assets/NavSheets-CrtyWj1T.js","revision":"bed0c76f6e7d"},{"url":"/assets/NewPasswordSheet-DzGDkMH2.js","revision":"77f4cbf8a137"},{"url":"/assets/NewsScreen-CcW2rba3.js","revision":"730606c67854"},{"url":"/assets/NoteComposerSheet-CEof4xTf.js","revision":"62c1f99ebcc5"},{"url":"/assets/NotesScreen-CHD2JXhp.js","revision":"6cdfea177abb"},{"url":"/assets/NotificationCenterSheet-CjnpnsCr.js","revision":"3fce78cfb744"},{"url":"/assets/NotificationRunner-BM2kJc8M.js","revision":"7b618b16a65c"},{"url":"/assets/NotificationSettingsScreen-ByV2x1Wi.js","revision":"c8ff4affd125"},{"url":"/assets/Onboarding-D6VNDeZC.js","revision":"952b9ac9f7ad"},{"url":"/assets/OnboardingSheet-DaCVNtB3.js","revision":"0fa9fffa2939"},{"url":"/assets/OrderSheet-BMLd1KWr.js","revision":"b219d8930747"},{"url":"/assets/OrderViewSheet-BEH0_sBq.js","revision":"f7d008559e0e"},{"url":"/assets/OrdersScreen-BhFMmIE6.js","revision":"01cac637d64a"},{"url":"/assets/PasskeysScreen-BqRUVntl.js","revision":"362787b7667e"},{"url":"/assets/PaymentSheet-bToivHiG.js","revision":"2948bb6a3689"},{"url":"/assets/PaymentSheet-oMr05KQu.js","revision":"008c45e446f2"},{"url":"/assets/PdfPreview-BEDb8sEd.js","revision":"ebfd9a946790"},{"url":"/assets/PersonLinkBanner-C9x2q2f8.js","revision":"227aebbe222d"},{"url":"/assets/PlanParts-iWtIjM0S.js","revision":"bd29ba6572a0"},{"url":"/assets/PlannerScreen-1GNNRkA3.js","revision":"850a1d244c13"},{"url":"/assets/PlayerHost-CYwFBjMl.js","revision":"fb69d21b73af"},{"url":"/assets/PlaylistSheet-BHKdEvYY.js","revision":"1e6f8e4bfad8"},{"url":"/assets/ProductSheet-BVqQ9sdT.js","revision":"7941f10c599a"},{"url":"/assets/ProductViewSheet-D8cMNY9k.js","revision":"3bd202f8cd29"},{"url":"/assets/ProfileEditSheet-QhugFrqN.js","revision":"ff607fb08e72"},{"url":"/assets/ProfileScreen-B9pK-N-F.js","revision":"0e343498474c"},{"url":"/assets/ProfileSheet-5IJCXM_S.js","revision":"ce1e80be8e0d"},{"url":"/assets/ProfileSheets-D2pI5nv0.js","revision":"143d6d3ce3e0"},{"url":"/assets/ProjectComposerSheet-BcBlnlLC.js","revision":"2dccddd9484b"},{"url":"/assets/ProjectDetailScreen-CwtP2S-O.js","revision":"ae670ec3b809"},{"url":"/assets/ProjectsScreen-B6TT6mQu.js","revision":"278e08a28a2d"},{"url":"/assets/QuickLink-CVMFHykX.js","revision":"baaaa657acde"},{"url":"/assets/QuoteScreen-BY0rhYho.js","revision":"bbfc99a44300"},{"url":"/assets/QuoteSheet-C8e1QjGD.js","revision":"f6135f2f3c02"},{"url":"/assets/QuotesScreen-DXPlOTTE.js","revision":"1b50f8df48a4"},{"url":"/assets/ReceiptViewerSheet-Dyj8RgPo.js","revision":"716a22933d4a"},{"url":"/assets/ReleaseNotesScreen-BLTKHVUO.js","revision":"96825cf38237"},{"url":"/assets/RemindersSheet-2WPF7uGb.js","revision":"c74c30ccd5f7"},{"url":"/assets/ReportScreen-VVs5oh4b.js","revision":"2ffe78927104"},{"url":"/assets/ReportsScreen-BInsrs5c.js","revision":"e3cb380ea23e"},{"url":"/assets/RuleSheet-B2cfjfK8.js","revision":"2bc0dbcf5e92"},{"url":"/assets/SaleSheets-COhxW_U7.js","revision":"3a0dc53bc584"},{"url":"/assets/SalesSection-B9DIVF_o.js","revision":"48986bd453b7"},{"url":"/assets/SavedScreen-CkrELhui.js","revision":"27cee498a4a9"},{"url":"/assets/SavedSheet-O2rL8owe.js","revision":"128de7668fa2"},{"url":"/assets/SavedViewSheet-B7SYkIVx.js","revision":"9e1c58e1b155"},{"url":"/assets/ScanParts-ZZwW91Mg.js","revision":"f6f5e4a3280b"},{"url":"/assets/ScanSheet-kXnBKjm3.js","revision":"192083dd89a5"},{"url":"/assets/ScheduleSheet-zRu6vpM0.js","revision":"4efa996eacaf"},{"url":"/assets/SchedulesScreen-BKUbEbsn.js","revision":"c950839261a8"},{"url":"/assets/SessionsSheet-XOltUzDN.js","revision":"838556cdbc52"},{"url":"/assets/ShortcutsSheet-CtFw86JY.js","revision":"dec750d0e414"},{"url":"/assets/ShortsScreen-C2WIzUXT.js","revision":"f4fda450ec6d"},{"url":"/assets/ShortsSettingsSheet-BBOd6gVp.js","revision":"fa9e63e917b5"},{"url":"/assets/SidebarEditSheet-DPpuLEev.js","revision":"9493225bf4bd"},{"url":"/assets/SignInSheet-Dks_lo0A.js","revision":"c6e6e1da914c"},{"url":"/assets/SiteDetailScreen-BLtRIZrB.js","revision":"28b6330517aa"},{"url":"/assets/SiteMark-CveXdAol.js","revision":"999b323edc1c"},{"url":"/assets/SiteSheet-CxgU-K2T.js","revision":"bf5c91473445"},{"url":"/assets/SitesScreen-AJ-uDLxA.js","revision":"b2d48117df46"},{"url":"/assets/SocialScreen-DGhTgn0F.js","revision":"496378f6151b"},{"url":"/assets/SocialStudioScreen-BiQ7Nmc6.js","revision":"2fe278e5228d"},{"url":"/assets/Sortable-D4iEeSd-.js","revision":"18e4dc23f387"},{"url":"/assets/SourceSheet-tKDGv1NB.js","revision":"ece2706f2c03"},{"url":"/assets/SourcesScreen-B5NB_Ru7.js","revision":"656a7c7e9709"},{"url":"/assets/StagesSheet-BcgE19A9.js","revision":"0653f1cc06e8"},{"url":"/assets/StatementImportSheet-CA5IXte7.js","revision":"a5739b0adf8a"},{"url":"/assets/StockScreen-cZHgZwFV.js","revision":"55b65a3232b2"},{"url":"/assets/SubscriptionsScreen-DNeZZZDd.js","revision":"4a480818bf85"},{"url":"/assets/SystemSheets-D0NUpG5d.js","revision":"029bf4129e13"},{"url":"/assets/TargetSheet-BJvhLIR7.js","revision":"24bcf7c88311"},{"url":"/assets/TargetsScreen-C0s9De94.js","revision":"67247c704d9f"},{"url":"/assets/TaskComposerSheet-C7Gos3UD.js","revision":"2d1ba6e76b14"},{"url":"/assets/TelegramBotSheet-CsC_0IJL.js","revision":"ef7aab7f6f38"},{"url":"/assets/TelegramConnectSheet-Cgf8hAIy.js","revision":"b31a35747854"},{"url":"/assets/TelegramInboxSheet-DoYOXMiG.js","revision":"0ff03f9892b7"},{"url":"/assets/TelegramShareSheet-DeZrm194.js","revision":"1d7e7b357c9f"},{"url":"/assets/TemplatesSheet-Dl04DngM.js","revision":"b30d27b62105"},{"url":"/assets/TransactionSheet-BuNB5fR2.js","revision":"c7db69ed32a5"},{"url":"/assets/TransactionsScreen-Bms8y041.js","revision":"5a5e16688538"},{"url":"/assets/TrashScreen-BLqS6htX.js","revision":"9461475c9a11"},{"url":"/assets/UnreadBadge-DQ0s3XDO.js","revision":"31e3d72f7f75"},{"url":"/assets/VersionSheet-BgNtVkZD.js","revision":"ec11204b25a1"},{"url":"/assets/VideoScreen-DTRImBHW.js","revision":"de151a1078e8"},{"url":"/assets/VideoSheet-BzcRF85v.js","revision":"0502877d877a"},{"url":"/assets/WeatherCard-BUnuTxXA.js","revision":"383dd822f059"},{"url":"/assets/WeatherCard-CErBp_vK.css","revision":"70848f09b088"},{"url":"/assets/WorkHoursSheet-B-7wfkIP.js","revision":"0ae46a2eecca"},{"url":"/assets/WorkspaceChips-DoD4bNRB.js","revision":"513d53129686"},{"url":"/assets/WorkspaceSheets-Ctr0BmSa.js","revision":"7cda2b7a8e8a"},{"url":"/assets/YouTubeScreen-BOUhwh0S.js","revision":"1603f6cf4f2d"},{"url":"/assets/actions-BIzA_2et.js","revision":"2bb7295c44ee"},{"url":"/assets/actions-BpHhoGGh.js","revision":"fc2294597abd"},{"url":"/assets/actions-CBamnC1j.js","revision":"7ba997df40d6"},{"url":"/assets/actions-D1BogE7c.js","revision":"c5e1b019db07"},{"url":"/assets/actions-DDf0bJg6.js","revision":"364f3ded7591"},{"url":"/assets/actions-LqpmH4im.js","revision":"405e447d6b9c"},{"url":"/assets/actions-PGE7Ey8W.js","revision":"1b3f62347ee7"},{"url":"/assets/actions-X_FCJtFa.js","revision":"a8381a217fd1"},{"url":"/assets/actions-cu463uyo.js","revision":"9d067872b17b"},{"url":"/assets/api-D5XvVLcC.js","revision":"91d791f9120b"},{"url":"/assets/archiveExport-DHqN0isG.js","revision":"712950b9828a"},{"url":"/assets/avatar-gMfb9QRm.js","revision":"a01275d6c956"},{"url":"/assets/barcode-DAg8Zty3.js","revision":"21c0af18dd83"},{"url":"/assets/body-BJkQmCyW.js","revision":"e10f45d14f13"},{"url":"/assets/calendarLink-A9dnPRWQ.js","revision":"172861390e78"},{"url":"/assets/categories-DXPEN4ki.js","revision":"532f9cd701ec"},{"url":"/assets/chartColors-EVoyWEvM.js","revision":"ad5f2cfb028a"},{"url":"/assets/chrome-dark-DinbCNkn.webp","revision":"57aae9e6d34e"},{"url":"/assets/chrome-dark-small-BOqI5C8R.webp","revision":"101946d49a6e"},{"url":"/assets/chrome-light-BKfMuNsq.webp","revision":"57a4fe906be0"},{"url":"/assets/chrome-light-small-Cis3ZJHD.webp","revision":"be9c64400aa7"},{"url":"/assets/clipboard-Ba_UBPp3.js","revision":"0165dd5d50b5"},{"url":"/assets/config-B1ybIcsX.js","revision":"ccb5495fcd12"},{"url":"/assets/consent-CH6jb_oe.js","revision":"45345f8c2f98"},{"url":"/assets/controller-Iv8SIw-U.js","revision":"3d1bfcfd48c5"},{"url":"/assets/correct-CEk7IR21.css","revision":"4df90846441b"},{"url":"/assets/correct-D-f89-VO.js","revision":"a12fe9bb84bd"},{"url":"/assets/critical-DDpIgLXG.js","revision":"0a90547b4d6f"},{"url":"/assets/csv-CmRUsK4k.js","revision":"dc32c7c4b108"},{"url":"/assets/csv-DPVJQMky.js","revision":"ec2cdc5188a3"},{"url":"/assets/cx-hZG6twJP.js","revision":"c1459af0a085"},{"url":"/assets/dates-BEYwZ9wN.js","revision":"be69af4b8101"},{"url":"/assets/db-DZyiIMeK.js","revision":"0598a1e32ca3"},{"url":"/assets/deleteAccount-2QJagW16.js","revision":"0fb5aa3b6481"},{"url":"/assets/demoMail-DX9VnSDT.js","revision":"a01f7999a742"},{"url":"/assets/device-DYsJNWOv.js","revision":"54bc6f0e68b4"},{"url":"/assets/deviceAi-BbRdhXvr.js","revision":"363858c5ca79"},{"url":"/assets/engine-Fx3JXoWw.js","revision":"4b7b11c4b252"},{"url":"/assets/files-COYm7lKH.js","revision":"0c3f0e77a732"},{"url":"/assets/financeOverview-CGD--jxo.js","revision":"88d7f981c677"},{"url":"/assets/flow-BAGikOrp.js","revision":"3cb0a601fa5b"},{"url":"/assets/focus-szKKYZpT.js","revision":"4248f9175513"},{"url":"/assets/fold-BAtyCwTs.js","revision":"2dcf7b4631ca"},{"url":"/assets/fold-DIWrCe6e.js","revision":"d847af53dd36"},{"url":"/assets/format-KN7khZ-b.js","revision":"c56e53c4eb88"},{"url":"/assets/gmail-CbRkcYmV.js","revision":"c6c608934571"},{"url":"/assets/go-BmLmjKGU.js","revision":"fd0e7895ba43"},{"url":"/assets/habits-BamyP9_O.js","revision":"99a5ee424828"},{"url":"/assets/haptics-o0bZAssV.js","revision":"fa7e95c2e8de"},{"url":"/assets/hashtags-4BAlbNvd.js","revision":"20289b794c35"},{"url":"/assets/hooks-DHghqsNi.js","revision":"89eb10de7bd2"},{"url":"/assets/icons-b_r6gxYk.js","revision":"9e6dc8b8ee1d"},{"url":"/assets/icsExport-Ck4dTdDs.js","revision":"1e6caf26591a"},{"url":"/assets/importContacts-BA9QKuj7.js","revision":"296570430499"},{"url":"/assets/index-CJwTYTtM.js","revision":"cd6955ff0fff"},{"url":"/assets/index-Ch71XB2O.css","revision":"38ae60708609"},{"url":"/assets/intel-DvCsnqBz.js","revision":"c634c494c5d3"},{"url":"/assets/invoice-DaftpEJG.js","revision":"0af52bfe87e4"},{"url":"/assets/keyboard-DCS1UoYM.js","revision":"04bfa7cacfe8"},{"url":"/assets/lastSync-DjvL3_Ws.js","revision":"0a2ea6eed51b"},{"url":"/assets/ledger-DDpfHyjk.js","revision":"115f1438688c"},{"url":"/assets/links-CXdzpswE.js","revision":"e15657763898"},{"url":"/assets/logic-B4J6vHqg.js","revision":"6b80b8ff71de"},{"url":"/assets/logic-BamOn-Sb.js","revision":"1a65d783c555"},{"url":"/assets/logic-C4ND4jty.js","revision":"7febf0e8cf98"},{"url":"/assets/logic-CixIBhI2.js","revision":"99a2d1a71b5c"},{"url":"/assets/logic-CvOZLhxf.js","revision":"68d67a7fd784"},{"url":"/assets/logic-DL3-sYfu.js","revision":"7f76a4134262"},{"url":"/assets/logic-Dof70I4_.js","revision":"a5970f682c68"},{"url":"/assets/logic-DtCGARnj.js","revision":"c700a9685661"},{"url":"/assets/logic-K24g7nX8.js","revision":"ac75d3858b2c"},{"url":"/assets/logic-fVKXQWLY.js","revision":"22425eb2778e"},{"url":"/assets/logo-DnuGo_DO.js","revision":"f4984f0e7e0d"},{"url":"/assets/mail-CFEPbuei.js","revision":"ce2be1ab9f87"},{"url":"/assets/mailSource-D_Z3Q3EO.js","revision":"54932d959252"},{"url":"/assets/module-SbGlafOp.js","revision":"fda4cab21a50"},{"url":"/assets/money-D_ARhtel.js","revision":"e42c723d5748"},{"url":"/assets/oauth-DEyAHv_l.js","revision":"78b3b78ec3a2"},{"url":"/assets/ocr-CohbRWDK.js","revision":"3083301154c0"},{"url":"/assets/parse-CsGP6QQ7.js","revision":"33343bc6f450"},{"url":"/assets/parse-Dxx7QFP8.js","revision":"f53d56a3f325"},{"url":"/assets/parse-DySMfD_T.js","revision":"09b8f8037751"},{"url":"/assets/parts-B8Qrd1sY.js","revision":"b2b93e7ad028"},{"url":"/assets/parts-BMCjprii.js","revision":"303ee2d05546"},{"url":"/assets/parts-Bf3RiZ4T.js","revision":"685d0c62faf0"},{"url":"/assets/parts-BhaGDgpt.js","revision":"d2952a268805"},{"url":"/assets/parts-C1Npyszf.js","revision":"0b5a5830d653"},{"url":"/assets/parts-Ch2bApJn.js","revision":"91590cbebd1e"},{"url":"/assets/parts-CuNAkIKk.js","revision":"d1e90d781d39"},{"url":"/assets/parts-D8S-urR7.js","revision":"fb3f5a77c15b"},{"url":"/assets/parts-E9H8HbB1.js","revision":"b0d0f99287fb"},{"url":"/assets/parts-xJrS3MIj.js","revision":"5a710478b8d5"},{"url":"/assets/pdf-CRfiC6VA.js","revision":"8665fb9fcb81"},{"url":"/assets/pdfLogo-CbXnPoN9.js","revision":"d78a1bd1915f"},{"url":"/assets/pdfjsBrowser-DEx7qjTs.js","revision":"c603ec27f838"},{"url":"/assets/people-DbBQe2H7.js","revision":"9369244bcbc3"},{"url":"/assets/period-DLK4R-eC.js","revision":"db2267f1f873"},{"url":"/assets/pipeline-CWEiVDGu.js","revision":"8b55fbd51352"},{"url":"/assets/platform-G024d_73.js","revision":"1ae665dfad72"},{"url":"/assets/pointerDrag-CUtZziwN.js","revision":"8d6dea6bf84a"},{"url":"/assets/preload-helper-DdBB-4Xk.js","revision":"62071cf06e38"},{"url":"/assets/profile-Bvv9ppPC.js","revision":"06930b930489"},{"url":"/assets/push-CijCYgKl.js","revision":"10854f181203"},{"url":"/assets/react-DN_YpDKP.js","revision":"6561a622eb2e"},{"url":"/assets/repos-k4DNmZhY.js","revision":"cb38521ffd20"},{"url":"/assets/rolldown-runtime-DUjHZjTj.js","revision":"b8832fddfbc0"},{"url":"/assets/router-COU3QYo_.js","revision":"0b174bc0a283"},{"url":"/assets/sales-BfptSYzs.js","revision":"5324c6f7aa2b"},{"url":"/assets/sales-BrSqwMDm.js","revision":"83bd2580e9a3"},{"url":"/assets/search-16TM6fH1.js","revision":"bb181e41dfb8"},{"url":"/assets/seed-D-VT7o5A.js","revision":"f1393222e3b8"},{"url":"/assets/selectors-SJPTAN_X.js","revision":"d5cbccd29deb"},{"url":"/assets/selectors-r43oCqDR.js","revision":"dd713ff7f5be"},{"url":"/assets/settings-DBM-sIEu.js","revision":"d01cfe92d1d3"},{"url":"/assets/share-By81E2CN.js","revision":"46ed6047cf29"},{"url":"/assets/sheets-Bs9iboyK.js","revision":"541e8a1fe2f6"},{"url":"/assets/social-XzwixwS1.js","revision":"b13d263cd3a9"},{"url":"/assets/sources-C8EHB1KK.js","revision":"dc037ef04d50"},{"url":"/assets/stageNames-C9-mslhF.js","revision":"cbc3782d3353"},{"url":"/assets/states-Cbb2zqAb.js","revision":"cc45cccbec25"},{"url":"/assets/store-BbNrsBqz.js","revision":"9448b1cf6259"},{"url":"/assets/store-Bvw1TDNV.js","revision":"ac6e9d2914d9"},{"url":"/assets/store-C_2d4pfl.js","revision":"4a5eb3002ba1"},{"url":"/assets/store-CxyGf02h.js","revision":"e79b05a8ce5f"},{"url":"/assets/studentCards-BS6Uo3W4.js","revision":"a7859027a3e3"},{"url":"/assets/suggest-QbFWBfxe.js","revision":"9323faae3d14"},{"url":"/assets/supabase-1zhK-TRt.js","revision":"df128fa293ff"},{"url":"/assets/system-DiWQC6oX.js","revision":"57cdbd8a951d"},{"url":"/assets/tags-fErpMoeP.js","revision":"1f1161d7c3ef"},{"url":"/assets/target-BlakPllW.js","revision":"3b91173598f2"},{"url":"/assets/tiHero-IGYRb96y.js","revision":"547ed3d1c205"},{"url":"/assets/toasts-OlLuSf6N.js","revision":"41f05847a3fe"},{"url":"/assets/trash-sNpW_K4e.js","revision":"cc469297744a"},{"url":"/assets/types-YJn3AdNQ.js","revision":"7a9368d8a72c"},{"url":"/assets/ui-CSQXR07X.js","revision":"128275667fc9"},{"url":"/assets/useCaptcha-zjiN5Mjz.js","revision":"66eaf7cba9b1"},{"url":"/assets/useInstagram-Dg9xraJR.js","revision":"3ef6a53b98e6"},{"url":"/assets/useLinks-BmU6vQEQ.js","revision":"5a146a04a01d"},{"url":"/assets/useProgressiveCount-CSAWFELh.js","revision":"100487623728"},{"url":"/assets/useTelegram-CYMOt7xl.js","revision":"2d5f14922b6f"},{"url":"/assets/validate-DOBanp1G.js","revision":"078109ed2f1f"},{"url":"/assets/vendor-exKiCKfO.js","revision":"51cab996da25"},{"url":"/assets/workspaces-DKKx8Xu1.js","revision":"0b0c07cc2b89"},{"url":"/assets/xlsx-CGVI9-NW.js","revision":"9fbd9970d272"},{"url":"/assets/youtube-Bti5T1CL.js","revision":"dc6dd5605efc"},{"url":"/boot.js","revision":"ad67d56183a1"},{"url":"/favicon.svg","revision":"6d5ec3d46387"},{"url":"/fonts/Inter-Regular.ttf","revision":"0600a5c1a81c"},{"url":"/fonts/Inter-SemiBold.ttf","revision":"2a4693dcec61"},{"url":"/fonts/OFL.txt","revision":"5b9321a4298c"},{"url":"/gizlilik.html","revision":"e11c9c648083"},{"url":"/gmail-donus.html","revision":"e34276548da5"},{"url":"/gmail-donus.js","revision":"ebab465cbf9a"},{"url":"/icons/apple-touch-icon.png","revision":"ab39133e0a25"},{"url":"/icons/favicon-32.png","revision":"662595549a4e"},{"url":"/icons/icon-192.png","revision":"7ba9b495fdec"},{"url":"/icons/icon-512.png","revision":"5cb9f0ec9e2f"},{"url":"/icons/icon-maskable-192.png","revision":"269306e181ff"},{"url":"/icons/icon-maskable-512.png","revision":"8c579a0a6382"},{"url":"/","revision":"501b88ff62cb"},{"url":"/kosullar.html","revision":"e302ae620477"},{"url":"/manifest.webmanifest","revision":"b1cc93808d71"},{"url":"/youtube-donus.html","revision":"5835d08057c7"},{"url":"/youtube-donus.js","revision":"0043015fca96"}];
const VERSION = __SW_VERSION__;
const PREFIX = "mbone";
const PRECACHE = `${PREFIX}-precache-${VERSION}`;
const RUNTIME = `${PREFIX}-runtime-v1`;
/** Fiş okuyucunun dosyaları (ilk kullanımda indirilir, adresleri sürümlü: /ocr/v7/…); kırpılmaz */
const OCR_CACHE = `${PREFIX}-ocr-v7`;
const MANIFEST_KEY = "/__mbone-precache-manifest";
const SHELL_URL = "/";
const RUNTIME_MAX_ENTRIES = 60;
// worker: PDF okuyucunun modül worker'ı da (önceden önbellekte değil; bir kez kullanılınca çevrimdışı da çalışsın)
const RUNTIME_DESTINATIONS = new Set([
	"image",
	"font",
	"style",
	"script",
	"worker"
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
		return new Response("<!doctype html><meta charset=\"utf-8\"><title>MB.ONE</title><p>Çevrimdışısın ve uygulama henüz önbelleğe alınmadı.</p>", {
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
