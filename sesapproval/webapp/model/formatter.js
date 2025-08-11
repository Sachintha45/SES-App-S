sap.ui.define([], function () {
	"use strict";
	return {
		currencyValue: function (t) {
			if (!t) {
				return ""
			}
			return parseFloat(t).toFixed(2)
		},
		isSubstitution: function (t) {
			if (t) {
				return true
			}
			return false
		}
	}
});