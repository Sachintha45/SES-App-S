sap.ui.define(["lion/ses/approval/sesapproval/controller/BaseController", "sap/ui/model/json/JSONModel", "lion/ses/approval/sesapproval/model/formatter",
	"sap/m/MessageToast", "sap/m/MessageBox","sap/ui/core/routing/History","sap/ui/Device"
], function (e, t, i, o, n,History,a) {
	"use strict";
	return e.extend("lion.ses.approval.sesapproval.controller.LineItem", {
        onInit: function () {
			var viewModel = new t({
				busy: false,
				delay: 0,
				lineItemListTitle: this.getResourceBundle().getText("detailLineItemTableHeading"),
				message:""
			});
			this.getRouter().getRoute("object2").attachPatternMatched(this._onObjectMatched, this);
			this.setModel(viewModel, "detailView");
			this.getOwnerComponent().getModel().metadataLoaded().then(this._onMetadataLoaded.bind(this))

		},

		_onObjectMatched: function (oEvent) {
			
			var workitemid = oEvent.getParameter("arguments").objectId1;
			var sesnumber = oEvent.getParameter("arguments").objectId2;
			var packageno = oEvent.getParameter("arguments").objectId3;
			var line = oEvent.getParameter("arguments").objectId4;

			this.workitemid = workitemid;
			this.sesnumber = sesnumber;
			this.packageno = packageno;
			this.line = line;
			this.getModel().metadataLoaded().then(function () {
				var oKey = this.getModel().createKey("ItemDetailCollectionSet", {
					WorkitemID: this.workitemid,
					SesNumber:this.sesnumber,
					PackageNo:this.packageno,
					Line:this.line
				});
				this._bindView("/" + oKey )
			}.bind(this))
		},
			_bindView: function (entityPath) {
			var t = this.getModel("detailView");
			t.setProperty("/busy", false);
			this.getView().bindElement({
				path: entityPath,
				parameters: {
					expand: "NavItemToItemAccnts"
				},
				events: {
					/*change: this._onBindingChange.bind(this),*/
					dataRequested: function () {
						t.setProperty("/busy", true)
					},
					dataReceived: function () {
						t.setProperty("/busy", false)
					}
				}
			})
		},
				_onMetadataLoaded: function () {
			/* var e = this.getView().getBusyIndicatorDelay(),
				t = this.getModel("detailView"),
				i = this.byId("lineItemsList"),
				o = i.getBusyIndicatorDelay();
			t.setProperty("/delay", 0);
			t.setProperty("/lineItemTableDelay", 0);
			i.attachEventOnce("updateFinished", function () {
				t.setProperty("/lineItemTableDelay", o)
			});
			t.setProperty("/busy", true);
			t.setProperty("/delay", e) */
		},
				onListUpdateFinished: function (e) {
			var t, i = e.getParameter("total"),
				o = this.getModel("detailView");
			if (this.byId("lineItemsList").getBinding("items").isLengthFinal()) {
				if (i) {
					t = this.getResourceBundle().getText("detailLineItemTableHeadingCount", [i])
				} else {
					t = this.getResourceBundle().getText("detailLineItemTableHeading")
				}
				o.setProperty("/lineItemListTitle", t)
			}
		},
		onNavBack:function(){
			//window.history.go(-1);
			var e = !a.system.phone;
			this.getRouter().navTo("object", {
				objectId1: this.workitemid,
				objectId2: this.sesnumber,
			}, e)
		},
		removeLeadingZeros: function (sValue) {
    return sValue ? sValue.replace(/^0+/, "") : "";
}

	})
});