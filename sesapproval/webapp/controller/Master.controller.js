sap.ui.define(["lion/ses/approval/sesapproval/controller/BaseController", "sap/ui/model/json/JSONModel", "sap/ui/core/routing/History",
	"sap/ui/model/Filter", "sap/ui/model/FilterOperator", "sap/m/GroupHeaderListItem", "sap/ui/Device", "lion/ses/approval/sesapproval/model/formatter",
	"lion/ses/approval/sesapproval/model/grouper", "lion/ses/approval/sesapproval/model/GroupSortState"
], function (t, e, i, r, o, s, a, n, l, h) {
	"use strict";
	return t.extend("lion.ses.approval.sesapproval.controller.Master", {
		formatter: n,
		onInit: function () {
			var t = this.byId("list"),
				e = this._createViewModel(),
				i = t.getBusyIndicatorDelay();
			this._oGroupSortState = new h(e, l.groupUnitNumber(this.getResourceBundle()));
			this._oList = t;
			this._oListFilterState = {
				aFilter: [],
				aSearch: []
			};
			this.setModel(e, "masterView");
			t.attachEventOnce("updateFinished", function () {
				e.setProperty("/delay", i)
			});
			this.getView().addEventDelegate({
				onBeforeFirstShow: function () {
					this.getOwnerComponent().oListSelector.setBoundMasterList(t)
				}.bind(this)
			});
			this.getRouter().getRoute("master").attachPatternMatched(this._onMasterMatched, this);
			this.getRouter().attachBypassed(this.onBypassed, this)
		},
		onUpdateFinished: function (t) {
			this._updateListItemCount(t.getParameter("total"));
			this.byId("pullToRefresh").hide()
		},
		onSearch: function (t) {
			if (t.getParameters().refreshButtonPressed) {
				this.onRefresh();
				return
			}
			var e = t.getParameter("query");
			if (e) {
				this._oListFilterState.aSearch = [new r("InvoiceNo", o.Contains, e), new r("PoNumber", o.Contains, e), new r("SupplierName", o.Contains,
					e.toUpperCase()), new r("SupplierID", o.Contains, e), new r("CreatedByName", o.Contains, e), new r("CreatedByID", o.Contains, e
					.toUpperCase()), new r("SubstitutingForName", o.Contains, e)]
			} else {
				this._oListFilterState.aSearch = []
			}
			this._applyFilterSearch()
		},
		onRefresh: function () {
			var oBinding = this._oList.getBinding("items");
			oBinding.refresh();
			var oList = this._oList;
			this.getOwnerComponent().oListSelector.oWhenListLoadingIsDone =  new Promise(function (resolve, reject) {
       							 oBinding.attachEventOnce("dataReceived", function () {
           						 resolve({ list: oList });
       							 });
    							});
				    this.getOwnerComponent().oListSelector.oWhenListLoadingIsDone.then(function(result){
								var aItems = result.list.getItems();
								if (aItems.length > 0 && !result.list.getSelectedItem()) {
            							var oFirstItem = aItems[0];
            							this.getOwnerComponent().getRouter().navTo("object", {
											objectId1: oFirstItem.getBindingContext().getProperty("WorkitemID"),
											objectId2: oFirstItem.getBindingContext().getProperty("SesNumber"),
										}, true);
        						}else if(aItems.length == 0 ){
									this.getOwnerComponent().getRouter().getTargets().display("detailNoObjectsAvailable");
								}
							}.bind(this)); 		
		},
		onSort: function (t) {
			var e = t.getSource().getSelectedItem().getKey(),
				i = this._oGroupSortState.sort(e);
			this._applyGroupSort(i)
		},
		onGroup: function (t) {
			var e = t.getSource().getSelectedItem().getKey(),
				i = this._oGroupSortState.group(e);
			this._applyGroupSort(i)
		},
		onOpenViewSettings: function () {
			if (!this._oViewSettingsDialog) {
				this._oViewSettingsDialog = sap.ui.xmlfragment("archlight.mir7n.view.ViewSettingsDialog", this);
				this.getView().addDependent(this._oViewSettingsDialog);
				this._oViewSettingsDialog.addStyleClass(this.getOwnerComponent().getContentDensityClass())
			}
			this._oViewSettingsDialog.open()
		},
		onConfirmViewSettingsDialog: function (t) {
			var e = t.getParameters().filterItems,
				i = [],
				s = [];
			e.forEach(function (t) {
				switch (t.getKey()) {
				case "Filter1":
					i.push(new r("Value", o.LE, 100));
					break;
				case "Filter2":
					i.push(new r("Value", o.GT, 100));
					break;
				default:
					break
				}
				s.push(t.getText())
			});
			this._oListFilterState.aFilter = i;
			this._updateFilterBar(s.join(", "));
			this._applyFilterSearch()
		},
		onSelectionChange: function (oEvent) {
			this._showDetail(oEvent.getParameter("listItem") ||oEvent.getSource())
		},
		onBypassed: function () {
			this._oList.removeSelections(true)
		},
		createGroupHeader: function (t) {
			return new s({
				title: t.text,
				upperCase: false
			})
		},
		onNavBack: function () {
			var t = i.getInstance().getPreviousHash(),
				e = sap.ushell.Container.getService("CrossApplicationNavigation");
			if (t !== undefined || !e.isInitialNavigation()) {
				history.go(-1)
			} else {
				e.toExternal({
					target: {
						shellHash: "#Shell-home"
					}
				})
			}
		},
		_createViewModel: function () {
			return new e({
				isFilterBarVisible: false,
				filterBarLabel: "",
				delay: 0,
				title: this.getResourceBundle().getText("masterTitleCount", [0]),
				noDataText: this.getResourceBundle().getText("masterListNoDataText"),
				sortBy: "InvoiceNo",
				groupBy: "None"
			})
		},
		_onMasterMatched: function () {

			// New Insertion
			var oListSelector = this.getOwnerComponent().oListSelector;
	/* 		oListSelector ._oWhenListHasBeenSet = new Promise(function (t) {
				this._fnResolveListHasBeenSet = t
			}.bind(this)); */
			oListSelector .oWhenListLoadingIsDone = new Promise(function (t, e) {
				oListSelector ._oWhenListHasBeenSet.then(function (i) {
					i.getBinding("items").attachEventOnce("dataReceived", function (n) {

						if (!n.getParameter("data")) {
							e({
								list: i,
								error: true
							})
						}
						var s = i.getItems()[0];
						if (s) {
							t({
								list: i,
								firstListitem: s
							})
						} else {
							e({
								list: i,
								error: false
							})
						}
					})
				})
			}.bind(this))
			//----------------

			this.getOwnerComponent().oListSelector.oWhenListLoadingIsDone.then(function (t) {
	
				console.log(t.firstListitem.getBindingContext().getProperty("WorkitemID"));
				if (t.list.getMode() === "None") {
					return
				}
				//var e = t.firstListitem.getBindingContext().getProperty("WorkitemID");
				
				this.getRouter().navTo("object", {
					objectId1: t.firstListitem.getBindingContext().getProperty("WorkitemID"),
					objectId2: t.firstListitem.getBindingContext().getProperty("SesNumber"),
				}, true)
			}.bind(this), function (t) {
				if (t.error) {
					return
				}
				this.getRouter().getTargets().display("detailNoObjectsAvailable")
			}.bind(this))
		},
		_showDetail: function (oListItem) {
			var e = !a.system.phone;
			this.getRouter().navTo("object", {
				objectId1: oListItem.getBindingContext().getProperty("WorkitemID"),
				objectId2: oListItem.getBindingContext().getProperty("SesNumber"),
			}, e)

		},
		_updateListItemCount: function (t) {
			var e;
			if (this._oList.getBinding("items").isLengthFinal()) {
				e = this.getResourceBundle().getText("masterTitleCount", [t]);
				this.getModel("masterView").setProperty("/title", e)
			}
		},
		_applyFilterSearch: function () {
			var t = this._oListFilterState.aSearch;
			var e;
			if (t.length > 0) {
				e = new r({
					filters: t,
					and: false,
					caseSensitive: false
				})
			} else {
				e = []
			}
			var i = this.getModel("masterView");
			this._oList.getBinding("items").filter(e, "Application");
			if (t.length !== 0) {
				i.setProperty("/noDataText", this.getResourceBundle().getText("masterListNoDataWithFilterOrSearchText"))
			} else if (this._oListFilterState.aSearch.length > 0) {
				i.setProperty("/noDataText", this.getResourceBundle().getText("masterListNoDataText"))
			}
		},
		_applyGroupSort: function (t) {
			this._oList.getBinding("items").sort(t)
		},
		_updateFilterBar: function (t) {
			var e = this.getModel("masterView");
			e.setProperty("/isFilterBarVisible", this._oListFilterState.aFilter.length > 0);
			e.setProperty("/filterBarLabel", this.getResourceBundle().getText("masterFilterBarText", [t]))
		}
	})
});