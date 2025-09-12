/**
 * eslint-disable @sap/ui5-jsdocs/no-jsdoc
 */

sap.ui.define([
        "sap/ui/core/UIComponent",
        "sap/ui/Device",
        "lion/ses/approval/sesapproval/model/models",
        "lion/ses/approval/sesapproval/controller/ListSelector",
    ],
    function (UIComponent, Device, models,listSelector) {
        "use strict";

        return UIComponent.extend("lion.ses.approval.sesapproval.Component", {
            metadata: {
                manifest: "json"
            },

            /**
             * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
             * @public
             * @override
             */
            init: function () {
                // call the base component's init function
               this.oListSelector = new listSelector;
                UIComponent.prototype.init.apply(this, arguments);

                // enable routing
                this.getRouter().initialize();

                // set the device model
                this.setModel(models.createDeviceModel(), "device");
            }
        });
    }
);