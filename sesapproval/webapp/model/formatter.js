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
		},
		removeLeadingZeros: function (sValue) {
            if (!sValue) {
             return "";
    }
             return sValue.replace(/^0+/, "");  // strip leading zeros
        }
		
	}
});