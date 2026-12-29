/* MB.ONE service worker · sürüm 54e6132a518a · derlemede üretildi, elle düzenlemeyin. */
const __SW_VERSION__ = "54e6132a518a";
const __SW_PRECACHE__ = [{"url":"/assets/AccountSheet-DE0jnFZb.js","revision":"864865ae64ac"},{"url":"/assets/AccountSheets-DTOHxEaD.js","revision":"6397311ab6f2"},{"url":"/assets/ActivityScreen-C4N5HT2E.js","revision":"e51fa28fb766"},{"url":"/assets/AdminScreen-C7Je9YB_.js","revision":"acaffa25302f"},{"url":"/assets/AppSheets-CduDpZZt.js","revision":"b1d33336bc99"},{"url":"/assets/ApplicationsScreen-B8pMmu5g.css","revision":"590ba0d3cfb7"},{"url":"/assets/ApplicationsScreen-CeRJwsjU.js","revision":"81321414ebd8"},{"url":"/assets/ApprovalSheet-CC798Ek2.js","revision":"d9230bc5b42c"},{"url":"/assets/AppsScreen-BfXJGMf6.js","revision":"b6da28f61362"},{"url":"/assets/AssistantScreen-BSV2iQWi.js","revision":"2bf0be469669"},{"url":"/assets/AssistantScreen-DG0gcx-8.css","revision":"f8310fcc9bc1"},{"url":"/assets/AutomationsScreen-BAHADCAl.js","revision":"9cfe46c55a6f"},{"url":"/assets/BackupScreen-D94iAG7j.js","revision":"fbed3ccc1ad5"},{"url":"/assets/BarcodeScan-DWKJAET9.js","revision":"a844a346ac41"},{"url":"/assets/BatchScanSheet-8ZgM7SPV.js","revision":"a6e69a7b1b5b"},{"url":"/assets/BrandMark-D5rzxbMf.js","revision":"d30d362de82f"},{"url":"/assets/BudgetParts-DaRGBPnx.js","revision":"1dabf12852eb"},{"url":"/assets/BudgetScreen-C8xxGPXO.js","revision":"30f4c5c127d5"},{"url":"/assets/BudgetSheet-CeTUZxMA.js","revision":"dd79895bac89"},{"url":"/assets/BusinessScreen--L3VDCPA.js","revision":"176e02e36f0d"},{"url":"/assets/BusinessSheet-D3yoYazi.js","revision":"2abc4502f495"},{"url":"/assets/BusinessesScreen-DjIkpnDJ.js","revision":"0948481e82a0"},{"url":"/assets/CarryOverSheet-C6d0azgn.js","revision":"ab4663355b4f"},{"url":"/assets/CashFlowScreen-zkO1DrBc.js","revision":"39cb2b0457bb"},{"url":"/assets/CenterNav-0wAV4kge.js","revision":"4c3667a0fff8"},{"url":"/assets/ChannelIcon-DHv0EYa4.js","revision":"45b41c8b2f17"},{"url":"/assets/ChannelsSheet-ugN9xTIP.js","revision":"cd229717d28b"},{"url":"/assets/CollectionSheet-DK25Mm5P.js","revision":"ec2300344d91"},{"url":"/assets/CommandPalette-BH_TNWHu.js","revision":"6690faa39fe5"},{"url":"/assets/ComposeSheet-BsyDytQt.js","revision":"b8c090ec869a"},{"url":"/assets/Composer-Clk_vpb3.js","revision":"e98e1bae4cb3"},{"url":"/assets/ConflictsSheet-DcmpQAKV.js","revision":"2f850a43db17"},{"url":"/assets/ContactDetailScreen-D2vaJQLS.js","revision":"9dae15eedf8d"},{"url":"/assets/ContactSheet-CAELm63-.js","revision":"f986116f8ebf"},{"url":"/assets/ContactsScreen-Cde3um2G.js","revision":"18b1dc1ffa69"},{"url":"/assets/ContentSheet-j7GJov-5.js","revision":"1da2db0d0e02"},{"url":"/assets/ConvertSheet-Cr5OaiN1.js","revision":"d697944f29d4"},{"url":"/assets/CsvExportSheet-BN2gKhVb.js","revision":"9ef25f22b508"},{"url":"/assets/DebtDetailScreen-DTYOE6e4.js","revision":"a37f7b0fa0e3"},{"url":"/assets/DebtSheet-DkQI-Nza.js","revision":"ece7881509bb"},{"url":"/assets/DebtsScreen-Ds93SOms.js","revision":"57419eb3719c"},{"url":"/assets/DeleteAccountSheet-B9-8SFcz.js","revision":"e7e3af70458b"},{"url":"/assets/DocumentSheet-BjNe94Mm.js","revision":"0d1f106502de"},{"url":"/assets/DocumentViewSheet-C-Rit2z_.js","revision":"ecc3b23030c0"},{"url":"/assets/DocumentsScreen-CyG1pRQf.js","revision":"048f6b56981b"},{"url":"/assets/DocumentsSection-_PUA_HMZ.js","revision":"93987a280828"},{"url":"/assets/DragParts-Bipw0a23.js","revision":"d4085fda7791"},{"url":"/assets/EntryGrid-DvR12zsi.js","revision":"5107aa3051cc"},{"url":"/assets/EventComposerSheet-CzkhPC8h.js","revision":"a6e748fc8435"},{"url":"/assets/ExploreActions-ZTE5LRBw.js","revision":"5138529e3356"},{"url":"/assets/ExportDataSheet-DZ8aEOXK.js","revision":"3f585919f478"},{"url":"/assets/FeedItemSheet-DG9Y0Nr3.js","revision":"d282710c2082"},{"url":"/assets/FeedScreen-CSdFagqz.js","revision":"d65235ee41af"},{"url":"/assets/FeedSettingsSheet-1t9sqRRy.js","revision":"773e1e677834"},{"url":"/assets/FeedbackSheet-67G2nFeJ.js","revision":"c6250f4102fd"},{"url":"/assets/FiltersSheet-D8-jhlvq.js","revision":"2ccf287d475b"},{"url":"/assets/FinanceScreen-BwTIxmxf.js","revision":"5122f2d3a3f3"},{"url":"/assets/FocusGuard-xoKiCRwy.js","revision":"a9f684d601d6"},{"url":"/assets/FocusScreen-BS5DbB_w.js","revision":"c8fa271d38eb"},{"url":"/assets/FocusTaskSheet-CK2gQAFd.js","revision":"baf2ccf98585"},{"url":"/assets/Form-BzzXXTV2.js","revision":"7e32918f50f5"},{"url":"/assets/GoalSheets-B92_2e-5.js","revision":"435a0eb540a5"},{"url":"/assets/GoalsScreen-3W3lM1_f.js","revision":"6197d1adc65a"},{"url":"/assets/HabitSheets-B4AHeEqD.js","revision":"b716e5e04811"},{"url":"/assets/HabitsScreen-B6kXYcez.js","revision":"d123793d8a2b"},{"url":"/assets/HashtagSetSheet-CNVQxigZ.js","revision":"af129472e3de"},{"url":"/assets/HomeLayoutSheet-DlBbhbnU.js","revision":"a20eefad874c"},{"url":"/assets/Icon-CixZPbs9.js","revision":"7d24c78d1b9f"},{"url":"/assets/IcsExportSheet-CSYzNxRV.js","revision":"eef663fbfa05"},{"url":"/assets/IcsImportSheet-BDJ7bEw7.js","revision":"7de23490dee1"},{"url":"/assets/IdeaDetailScreen-Em31SsFo.js","revision":"47880890620e"},{"url":"/assets/IdeaSheet-BcURwTCr.js","revision":"54435c53433b"},{"url":"/assets/IdeasScreen-B3llLvDf.js","revision":"65c1e59ddda4"},{"url":"/assets/ImportContactsSheet-kadjUmY_.js","revision":"002ebfb5ebc3"},{"url":"/assets/ImportSheet-Bf3_02wa.js","revision":"ea577fbc9184"},{"url":"/assets/InfoRow-D3IIVqCh.js","revision":"5caa8496bb47"},{"url":"/assets/InstagramComments-cEZ8J9Gp.js","revision":"bb9ff721a77c"},{"url":"/assets/InstagramInboxSheet-CxgP3tDn.js","revision":"7cfe34538b30"},{"url":"/assets/IntegrationsScreen-Du1p7CN9.js","revision":"f163c1e3c260"},{"url":"/assets/InteractionSheet-CsovX95z.js","revision":"18b8e63373d2"},{"url":"/assets/JournalScreen-lvoohtQb.js","revision":"acf97565d851"},{"url":"/assets/LandingScreen-BE_lMhFQ.css","revision":"d36fb8a743cd"},{"url":"/assets/LandingScreen-C8z-S5nv.js","revision":"500f342bf3c2"},{"url":"/assets/Layout-McTSfRCn.js","revision":"0ad1fda343b0"},{"url":"/assets/LinkConfirmSheet-COIYPdOS.js","revision":"57220cd32f28"},{"url":"/assets/LinkSheet-CbbB9N3P.js","revision":"b6b8e743c620"},{"url":"/assets/LinkedTasks-DeE5vHyV.js","revision":"87a1cad0fbd9"},{"url":"/assets/MailCheckSheet-Bbob9ZwY.js","revision":"c6fc536519ff"},{"url":"/assets/MailNotifier-DdU2YmtO.js","revision":"40a2a702123b"},{"url":"/assets/MailScreen-B0awL3Vw.js","revision":"886df9511bb5"},{"url":"/assets/MessagesScreen-CcyDx5Wh.js","revision":"acb76579a354"},{"url":"/assets/MessagesScreen-r1fw6XAo.css","revision":"c262365259aa"},{"url":"/assets/MonthBars-C4X8e8vL.js","revision":"f0ce8b05b83c"},{"url":"/assets/MoveSheet-B1fVvGwQ.js","revision":"3a160a77324e"},{"url":"/assets/NavSheets-DOHWo9BO.js","revision":"485c27eb6e6b"},{"url":"/assets/NewPasswordSheet-BsPj-a6V.js","revision":"ef13956542f4"},{"url":"/assets/NewsScreen-COrGGboE.js","revision":"e486860cf31c"},{"url":"/assets/NoteComposerSheet-D3TyAHT2.js","revision":"84417e7ef155"},{"url":"/assets/NotesScreen-CGCZ1GV4.js","revision":"c5e8a7ea3247"},{"url":"/assets/NotificationCenterSheet-BojEGVZM.js","revision":"65fc806b9bc4"},{"url":"/assets/NotificationRunner-COF1byIk.js","revision":"90cb9ea86fd6"},{"url":"/assets/NotificationSettingsScreen-C7BGcjUc.js","revision":"faa9f702ebe0"},{"url":"/assets/Onboarding-DTekswXx.js","revision":"de21796521d6"},{"url":"/assets/OnboardingSheet-CPHcwONs.js","revision":"6ec3ad591acf"},{"url":"/assets/OrderSheet-VfUV9ctn.js","revision":"e52382f830d1"},{"url":"/assets/OrderViewSheet-B1-6tphm.js","revision":"da5fa684bd7f"},{"url":"/assets/OrdersScreen-CHWOqtFZ.js","revision":"b0d3ee24ca66"},{"url":"/assets/PasskeysScreen-CkCTnNhi.js","revision":"239c5c9e5a4b"},{"url":"/assets/PaymentSheet-DdkZRcCw.js","revision":"8c625b635b9e"},{"url":"/assets/PaymentSheet-SKMl-VWh.js","revision":"40470d46ceca"},{"url":"/assets/PdfPreview-COLUtQzE.js","revision":"543a0af48205"},{"url":"/assets/PersonLinkBanner-CkmNVz_B.js","revision":"d1a777650285"},{"url":"/assets/PlanParts-BnWyXzt_.js","revision":"bb2d1d7cb30e"},{"url":"/assets/PlannerScreen-CdpDxPfe.js","revision":"2ed00e09dd2d"},{"url":"/assets/PlayerHost-fE5Kl5PS.js","revision":"db6555a716a8"},{"url":"/assets/PlaylistSheet-BNTwIJaX.js","revision":"2d995787cf76"},{"url":"/assets/ProductSheet-COmtZMgO.js","revision":"79ebd2143d8e"},{"url":"/assets/ProductViewSheet-CNo9SRTy.js","revision":"6224f91186e8"},{"url":"/assets/ProfileEditSheet-DXx3A9NN.js","revision":"3724a20fe94a"},{"url":"/assets/ProfileScreen-CUcXEezp.js","revision":"6546e22592e2"},{"url":"/assets/ProfileSheet-CDm7NUw9.js","revision":"2c5c5ec40a3e"},{"url":"/assets/ProfileSheets-DzQfm9sC.js","revision":"4e599f8d76c5"},{"url":"/assets/ProjectComposerSheet-C5-YOYYi.js","revision":"027ce3991e37"},{"url":"/assets/ProjectDetailScreen-DbSXl5Cn.js","revision":"edf36a858159"},{"url":"/assets/ProjectsScreen-D3ot02DB.js","revision":"d38420e1e923"},{"url":"/assets/QuickLink-CVMFHykX.js","revision":"baaaa657acde"},{"url":"/assets/QuoteScreen-D6v1gy0X.js","revision":"07057e8034b8"},{"url":"/assets/QuoteSheet-EWvIaUvo.js","revision":"0470a647c711"},{"url":"/assets/QuotesScreen-CJQoyM7b.js","revision":"da5e8d2b4d38"},{"url":"/assets/ReceiptViewerSheet-k8ZS9ibA.js","revision":"46c26edfe65a"},{"url":"/assets/ReleaseNotesScreen-Dd5sRdxH.js","revision":"abd0f0e5110d"},{"url":"/assets/RemindersSheet-C_CwOARC.js","revision":"7ae84f8f7740"},{"url":"/assets/ReportScreen-CcvNWYaG.js","revision":"c12728095283"},{"url":"/assets/ReportsScreen-DpNnRXww.js","revision":"a29cd3d54dd7"},{"url":"/assets/RuleSheet-HDtoLrC4.js","revision":"27cd1f963dbc"},{"url":"/assets/SaleSheets-Bl0I8G-P.js","revision":"5ea1e0831f42"},{"url":"/assets/SalesSection-DOF8QOw8.js","revision":"29d01ab4a68e"},{"url":"/assets/SavedScreen-Ca9aTsCv.js","revision":"f03d1f7035f9"},{"url":"/assets/SavedSheet-C7KAxvYw.js","revision":"4ee4bfa23e70"},{"url":"/assets/SavedViewSheet-DXTZ4GmF.js","revision":"ddf27a9410e6"},{"url":"/assets/ScanParts-DE8eIydn.js","revision":"f7c7b8b3854a"},{"url":"/assets/ScanSheet-DQ7mdK6p.js","revision":"dce1cc461cd4"},{"url":"/assets/ScheduleSheet-Dham8jq1.js","revision":"2000301a2179"},{"url":"/assets/SchedulesScreen-BQ-DMv9t.js","revision":"cb85f72078d4"},{"url":"/assets/SessionsSheet-BG0r2ZKw.js","revision":"7211116982cd"},{"url":"/assets/ShortcutsSheet-J4E1heqP.js","revision":"fef4bf3b1cde"},{"url":"/assets/ShortsScreen-Cq7nG92k.js","revision":"dc5f7284c7ff"},{"url":"/assets/ShortsSettingsSheet-z9B7fdWo.js","revision":"0893b5f82d2f"},{"url":"/assets/SidebarEditSheet-DgmuJgPS.js","revision":"3e566738bf64"},{"url":"/assets/SignInSheet-_7JbbKjc.js","revision":"0451784dad85"},{"url":"/assets/SiteDetailScreen-BxhwuQgD.js","revision":"b65821d9c43e"},{"url":"/assets/SiteMark-CHnjniwt.js","revision":"bd50af925000"},{"url":"/assets/SiteSheet-CFXRtO8w.js","revision":"ba43b57aa95c"},{"url":"/assets/SitesScreen-CbjtduPx.js","revision":"e29d44d4783c"},{"url":"/assets/SocialScreen-CJ_jDQJ7.js","revision":"da264e396640"},{"url":"/assets/SocialStudioScreen-CIR-WNit.js","revision":"650ad6e11d68"},{"url":"/assets/Sortable-CQIrznp0.js","revision":"d7ca4db49fea"},{"url":"/assets/SourceSheet-BnoyJ5mM.js","revision":"1ab0a9beef3d"},{"url":"/assets/SourcesScreen-CTKipk2c.js","revision":"8b21255ce306"},{"url":"/assets/StagesSheet-BkNYDnT-.js","revision":"58a54cd75788"},{"url":"/assets/StatementImportSheet-Cqq4QhaM.js","revision":"6d102d2003f6"},{"url":"/assets/StockScreen-B1lsnTNC.js","revision":"feab27b48b41"},{"url":"/assets/SubscriptionsScreen-BFg3gkf0.js","revision":"5633eb8b0d07"},{"url":"/assets/SystemSheets-Bj5xGM7Y.js","revision":"be562e586553"},{"url":"/assets/TargetSheet-DJHIjhiD.js","revision":"5c2c48e92551"},{"url":"/assets/TargetsScreen-Dlm886Tn.js","revision":"38567dc4317d"},{"url":"/assets/TaskComposerSheet-CLmGcsBP.js","revision":"8b38a7aaf858"},{"url":"/assets/TelegramBotSheet-Db0HMtTs.js","revision":"d836422e9504"},{"url":"/assets/TelegramConnectSheet-DsVybABO.js","revision":"92cd53dc8be0"},{"url":"/assets/TelegramInboxSheet-DbzAA_Qs.js","revision":"c213b3812162"},{"url":"/assets/TelegramShareSheet-D16MU2Qq.js","revision":"4c87ee35dbda"},{"url":"/assets/TemplatesSheet-BY9XTbLD.js","revision":"94ec04473097"},{"url":"/assets/TransactionSheet-CjQXJHBn.js","revision":"23514e95806d"},{"url":"/assets/TransactionsScreen-49j12JtD.js","revision":"9cbb1789c933"},{"url":"/assets/TrashScreen-_qileEBO.js","revision":"7becb128903b"},{"url":"/assets/UnreadBadge-Dsq8oMst.js","revision":"0039385a4086"},{"url":"/assets/VersionSheet-C57wgOau.js","revision":"59c6c0cbf7db"},{"url":"/assets/VideoScreen-rAhN1R4p.js","revision":"8d04dbe6d6fe"},{"url":"/assets/VideoSheet-BKDcHzgQ.js","revision":"dbbc319159e0"},{"url":"/assets/WeatherCard-CErBp_vK.css","revision":"70848f09b088"},{"url":"/assets/WeatherCard-CGDXa831.js","revision":"30bbdee33c55"},{"url":"/assets/WorkHoursSheet-DSk_Luih.js","revision":"4674d30b81d1"},{"url":"/assets/WorkspaceChips-BmC3jZLb.js","revision":"2fc9a9cdbfd3"},{"url":"/assets/WorkspaceSheets-DLvaWSxf.js","revision":"cd9d970186f7"},{"url":"/assets/YouTubeScreen-BXPKjX-y.js","revision":"a866bf02812c"},{"url":"/assets/actions-BEGo_iZv.js","revision":"c764831cc2de"},{"url":"/assets/actions-BVKzjUsR.js","revision":"887506f3828a"},{"url":"/assets/actions-BmeoAHzT.js","revision":"c2a63d924a7d"},{"url":"/assets/actions-CBcrCt76.js","revision":"6ab86fd73647"},{"url":"/assets/actions-CsUdQYr3.js","revision":"926ac3164008"},{"url":"/assets/actions-DVh3XFej.js","revision":"aaf49ee83bba"},{"url":"/assets/actions-DaoT0PBH.js","revision":"98767cf7920d"},{"url":"/assets/actions-cwYDGNsG.js","revision":"721453118d74"},{"url":"/assets/actions-vkhZ7nMy.js","revision":"750285799cb0"},{"url":"/assets/api-BnG30MMs.js","revision":"c7856d2a93f9"},{"url":"/assets/archiveExport-DEhZaLTR.js","revision":"52e953618a61"},{"url":"/assets/avatar-D9J2-YkC.js","revision":"676e87d469a4"},{"url":"/assets/barcode-DAg8Zty3.js","revision":"21c0af18dd83"},{"url":"/assets/body-UWXXIiJX.js","revision":"cf909bcc7b7d"},{"url":"/assets/calendarLink-A9dnPRWQ.js","revision":"172861390e78"},{"url":"/assets/categories-DXPEN4ki.js","revision":"532f9cd701ec"},{"url":"/assets/chartColors-EVoyWEvM.js","revision":"ad5f2cfb028a"},{"url":"/assets/chrome-dark-DinbCNkn.webp","revision":"57aae9e6d34e"},{"url":"/assets/chrome-dark-small-BOqI5C8R.webp","revision":"101946d49a6e"},{"url":"/assets/chrome-light-BKfMuNsq.webp","revision":"57a4fe906be0"},{"url":"/assets/chrome-light-small-Cis3ZJHD.webp","revision":"be9c64400aa7"},{"url":"/assets/clipboard-CLEkIKPe.js","revision":"1d2432cff68d"},{"url":"/assets/config-CLCNb8Ce.js","revision":"dcb74bc4e42b"},{"url":"/assets/controller-CuLOOpr8.js","revision":"13b2cc188374"},{"url":"/assets/correct-CEk7IR21.css","revision":"4df90846441b"},{"url":"/assets/correct-DAvsCbSW.js","revision":"042604478b19"},{"url":"/assets/critical-DDpIgLXG.js","revision":"0a90547b4d6f"},{"url":"/assets/csv-CmRUsK4k.js","revision":"dc32c7c4b108"},{"url":"/assets/csv-huBm-yTO.js","revision":"55d400ea9570"},{"url":"/assets/cx-hZG6twJP.js","revision":"c1459af0a085"},{"url":"/assets/dates-BEYwZ9wN.js","revision":"be69af4b8101"},{"url":"/assets/db-DZyiIMeK.js","revision":"0598a1e32ca3"},{"url":"/assets/deleteAccount-DMX6-JUQ.js","revision":"67fc790ee761"},{"url":"/assets/demoMail-DT5gOQJb.js","revision":"935cc0423a74"},{"url":"/assets/device-DYsJNWOv.js","revision":"54bc6f0e68b4"},{"url":"/assets/deviceAi-BbRdhXvr.js","revision":"363858c5ca79"},{"url":"/assets/engine-CDw-7gyg.js","revision":"255bdafdbee4"},{"url":"/assets/files-COYm7lKH.js","revision":"0c3f0e77a732"},{"url":"/assets/financeOverview-CuvNOFHF.js","revision":"0fc1a83b60c6"},{"url":"/assets/flow-BAGikOrp.js","revision":"3cb0a601fa5b"},{"url":"/assets/focus-szKKYZpT.js","revision":"4248f9175513"},{"url":"/assets/fold-BAtyCwTs.js","revision":"2dcf7b4631ca"},{"url":"/assets/fold-DIWrCe6e.js","revision":"d847af53dd36"},{"url":"/assets/format-KN7khZ-b.js","revision":"c56e53c4eb88"},{"url":"/assets/gmail-CQolsVDe.js","revision":"62cbc97b14e8"},{"url":"/assets/go-BPZbYQrI.js","revision":"45630923dce6"},{"url":"/assets/habits-BamyP9_O.js","revision":"99a5ee424828"},{"url":"/assets/haptics-C7qXpzV4.js","revision":"e55741d67bf5"},{"url":"/assets/hashtags-CT44EBgS.js","revision":"39895d727113"},{"url":"/assets/hooks-DHghqsNi.js","revision":"89eb10de7bd2"},{"url":"/assets/icons-b_r6gxYk.js","revision":"9e6dc8b8ee1d"},{"url":"/assets/icsExport-S_4JK4mc.js","revision":"73f9b66ea871"},{"url":"/assets/importContacts-k6kAKJhh.js","revision":"3f3a9c0454d2"},{"url":"/assets/index-BsLVM4Km.css","revision":"def4ecedee72"},{"url":"/assets/index-C-Tu8Oy5.js","revision":"a27c2f73a109"},{"url":"/assets/intel-ypqft6pS.js","revision":"0e5b4c96ab41"},{"url":"/assets/invoice-CDmjjoTX.js","revision":"7ea71098e077"},{"url":"/assets/keyboard-DCS1UoYM.js","revision":"04bfa7cacfe8"},{"url":"/assets/lastSync-DjvL3_Ws.js","revision":"0a2ea6eed51b"},{"url":"/assets/ledger-ZP6oB3lE.js","revision":"ee9099d17929"},{"url":"/assets/links-CXdzpswE.js","revision":"e15657763898"},{"url":"/assets/logic--MfNH46q.js","revision":"50bc7bb0f935"},{"url":"/assets/logic-5HrpA2bu.js","revision":"a0994c3d4c81"},{"url":"/assets/logic-BCFb_2ZU.js","revision":"d6e612537915"},{"url":"/assets/logic-BIMUB5iC.js","revision":"a6cf5930abdf"},{"url":"/assets/logic-BVwNnb2s.js","revision":"1ffb0e1c779d"},{"url":"/assets/logic-BWKtbzSg.js","revision":"4f6c8f0cb549"},{"url":"/assets/logic-COUOrwJU.js","revision":"fcead9201143"},{"url":"/assets/logic-DBtdRbk1.js","revision":"6d61aa9d9898"},{"url":"/assets/logic-DL3-sYfu.js","revision":"7f76a4134262"},{"url":"/assets/logic-Dof70I4_.js","revision":"a5970f682c68"},{"url":"/assets/logo-DH6L3SaY.js","revision":"3ab88b54a36f"},{"url":"/assets/mail-BhBDdPsz.js","revision":"8bc7f55a6b8c"},{"url":"/assets/mailSource-D3rUu9qj.js","revision":"d0533682c101"},{"url":"/assets/module-C3jw52Xy.js","revision":"2740ed7c735e"},{"url":"/assets/money-B7X6W_fk.js","revision":"656f136d4dcd"},{"url":"/assets/oauth-CJsOi7NO.js","revision":"ed60e90d11eb"},{"url":"/assets/ocr-CohbRWDK.js","revision":"3083301154c0"},{"url":"/assets/parse-DSV--BRG.js","revision":"00e45456c9e5"},{"url":"/assets/parse-DyzJ9SpU.js","revision":"f607a0afee0c"},{"url":"/assets/parse-ecTOO8Ca.js","revision":"8394e4ffbb1e"},{"url":"/assets/parts-30W_zEa1.js","revision":"51dd06271da7"},{"url":"/assets/parts-BdInIgzS.js","revision":"34bb21b71c41"},{"url":"/assets/parts-BkcmPWlF.js","revision":"19333f48fb21"},{"url":"/assets/parts-ByBdAvru.js","revision":"4c0d785fc323"},{"url":"/assets/parts-CHbETgIM.js","revision":"2daede81b850"},{"url":"/assets/parts-CODIZ88k.js","revision":"3e85c9ee0953"},{"url":"/assets/parts-DP68Aqzw.js","revision":"2b502fbd91c3"},{"url":"/assets/parts-N-RXVgRM.js","revision":"c333051ee67c"},{"url":"/assets/parts-XFFHuts4.js","revision":"6a901313c85b"},{"url":"/assets/parts-pjVv5cW5.js","revision":"62c70f178635"},{"url":"/assets/pdf-BMIKG3OA.js","revision":"eb7f996d5054"},{"url":"/assets/pdfLogo-DlnwLMYW.js","revision":"8235e88261d2"},{"url":"/assets/pdfjsBrowser-DbCbHFld.js","revision":"f14935e11b27"},{"url":"/assets/people-BWsnLg3p.js","revision":"2d4a9f097f01"},{"url":"/assets/period-DLK4R-eC.js","revision":"db2267f1f873"},{"url":"/assets/pipeline-CDrKZYQE.js","revision":"fa7ebcda0ca0"},{"url":"/assets/platform-BveuQPyV.js","revision":"007b4acf27e7"},{"url":"/assets/pointerDrag-p_JvK-Ev.js","revision":"4d669a94de34"},{"url":"/assets/preload-helper-DdBB-4Xk.js","revision":"62071cf06e38"},{"url":"/assets/profile-cqAcUB84.js","revision":"478cf2cc743c"},{"url":"/assets/push-CLFefJqJ.js","revision":"842715e814d3"},{"url":"/assets/react-DN_YpDKP.js","revision":"6561a622eb2e"},{"url":"/assets/repos-DlHY98Hz.js","revision":"e470783d7e16"},{"url":"/assets/rolldown-runtime-DUjHZjTj.js","revision":"b8832fddfbc0"},{"url":"/assets/router-COU3QYo_.js","revision":"0b174bc0a283"},{"url":"/assets/sales-DTtmbf5Y.js","revision":"ddd96d20e931"},{"url":"/assets/sales-Gvbonnuj.js","revision":"fac989981147"},{"url":"/assets/search-Cy4dWM4K.js","revision":"bbcaee83607e"},{"url":"/assets/seed-DJu7Sv_4.js","revision":"573740750ffc"},{"url":"/assets/selectors-BsVD30UE.js","revision":"3fee11ec275b"},{"url":"/assets/selectors-SJPTAN_X.js","revision":"d5cbccd29deb"},{"url":"/assets/settings-DeyJtg7F.js","revision":"5607290b7f7a"},{"url":"/assets/share-By81E2CN.js","revision":"46ed6047cf29"},{"url":"/assets/sheets-Bs9iboyK.js","revision":"541e8a1fe2f6"},{"url":"/assets/social-Up-hzG2U.js","revision":"3d0efacbb262"},{"url":"/assets/sources-DRPo9V0P.js","revision":"2bf139634c8a"},{"url":"/assets/stageNames-DDnn0rfW.js","revision":"1649376e87d9"},{"url":"/assets/states-BXWcj5K5.js","revision":"ca83242c4334"},{"url":"/assets/store-B01zGFSI.js","revision":"40665adf96da"},{"url":"/assets/store-BbNrsBqz.js","revision":"9448b1cf6259"},{"url":"/assets/store-ZO0PMAX2.js","revision":"b974b659e917"},{"url":"/assets/studentCards-DdDHfFkd.js","revision":"1b94d954714c"},{"url":"/assets/supabase-1zhK-TRt.js","revision":"df128fa293ff"},{"url":"/assets/system-DiWQC6oX.js","revision":"57cdbd8a951d"},{"url":"/assets/tags-fErpMoeP.js","revision":"1f1161d7c3ef"},{"url":"/assets/target-Bcon5-6X.js","revision":"4a549d75053d"},{"url":"/assets/tiHero-BhgdpiLu.js","revision":"730db00afc2f"},{"url":"/assets/toasts-BNKHT5ZP.js","revision":"1737852d1aef"},{"url":"/assets/trash-Cp0qEVxu.js","revision":"e50e7a0631b7"},{"url":"/assets/types-YJn3AdNQ.js","revision":"7a9368d8a72c"},{"url":"/assets/ui-DWll34z8.js","revision":"e6ff529239ff"},{"url":"/assets/useCaptcha-G8sVSncA.js","revision":"e457152bc3f3"},{"url":"/assets/useInstagram-D3uG_mgV.js","revision":"c341ec54bdb1"},{"url":"/assets/useLinks-BqRNAYkY.js","revision":"1c2959b7866d"},{"url":"/assets/useProgressiveCount-CSAWFELh.js","revision":"100487623728"},{"url":"/assets/useTelegram-Bf14K7ic.js","revision":"f74676fc7fe0"},{"url":"/assets/validate-iKM3sZT_.js","revision":"35ef28548d17"},{"url":"/assets/vendor-exKiCKfO.js","revision":"51cab996da25"},{"url":"/assets/workspaces-DVyf6-5_.js","revision":"028f94ce6a7f"},{"url":"/assets/xlsx-sKC2dIMq.js","revision":"6e0e7e993712"},{"url":"/assets/youtube-Bti5T1CL.js","revision":"dc6dd5605efc"},{"url":"/boot.js","revision":"ad67d56183a1"},{"url":"/favicon.svg","revision":"6d5ec3d46387"},{"url":"/fonts/Inter-Regular.ttf","revision":"0600a5c1a81c"},{"url":"/fonts/Inter-SemiBold.ttf","revision":"2a4693dcec61"},{"url":"/fonts/OFL.txt","revision":"5b9321a4298c"},{"url":"/gizlilik.html","revision":"33623ed20b72"},{"url":"/gmail-donus.html","revision":"e34276548da5"},{"url":"/gmail-donus.js","revision":"ebab465cbf9a"},{"url":"/icons/apple-touch-icon.png","revision":"ab39133e0a25"},{"url":"/icons/favicon-32.png","revision":"662595549a4e"},{"url":"/icons/icon-192.png","revision":"7ba9b495fdec"},{"url":"/icons/icon-512.png","revision":"5cb9f0ec9e2f"},{"url":"/icons/icon-maskable-192.png","revision":"269306e181ff"},{"url":"/icons/icon-maskable-512.png","revision":"8c579a0a6382"},{"url":"/","revision":"16b9220487ba"},{"url":"/kosullar.html","revision":"e302ae620477"},{"url":"/manifest.webmanifest","revision":"b1cc93808d71"},{"url":"/youtube-donus.html","revision":"5835d08057c7"},{"url":"/youtube-donus.js","revision":"0043015fca96"}];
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
