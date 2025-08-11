  
  sap.ui.define(["lion/ses/approval/sesapproval/controller/BaseController", "sap/ui/model/json/JSONModel"], function (e, t) {
	"use strict";
	return e.extend("lion.ses.approval.sesapproval.controller.App", {
		onInit: function () {
			/*var e, n, o = this.getOwnerComponent().oListSelector,
				i = this.getView().getBusyIndicatorDelay();
			e = new t({
				busy: true,
				delay: 0
			});
			this.setModel(e, "appView");
			n = function () {
				e.setProperty("/busy", false);
				e.setProperty("/delay", i)
			};
			this.getOwnerComponent().getModel().metadataLoaded().then(n);
			o.attachListSelectionChange(function () {
				this.byId("idAppControl").hideMaster()
			}, this);
			this.getView().addStyleClass(this.getOwnerComponent().getContentDensityClass())
			*/
		}
	})
});