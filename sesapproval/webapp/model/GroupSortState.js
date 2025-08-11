sap.ui.define(["sap/ui/base/Object", "sap/ui/model/Sorter"], function (e, o) {
	"use strict";
	return e.extend("lion.ses.approval.sesapproval.model.GroupSortState", {
		constructor: function (e, o) {
			this._oViewModel = e;
			this._fnGroupFunction = o
		},
		sort: function (e) {
			var t = this._oViewModel.getProperty("/groupBy");
			if (t !== "None") {
				this._oViewModel.setProperty("/groupBy", "None")
			}
			return [new o(e, false)]
		},
		group: function (e) {
			var t = [];
			if (e === "Value") {
				this._oViewModel.setProperty("/sortBy", "Value");
				t.push(new o("Value", false, this._fnGroupFunction.bind(this)))
			} else if (e === "None") {
				this._oViewModel.setProperty("/sortBy", "InvoiceNo")
			}
			return t
		}
	})
});