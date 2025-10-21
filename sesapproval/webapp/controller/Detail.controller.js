sap.ui.define(["lion/ses/approval/sesapproval/controller/BaseController", "sap/ui/model/json/JSONModel", "lion/ses/approval/sesapproval/model/formatter",
	"sap/m/MessageToast", "sap/m/MessageBox","sap/ui/Device"
], function (e, t, i, o, n, a) {
	"use strict";
	return e.extend("lion.ses.approval.sesapproval.controller.Detail", {
		formatter: i,
		onInit: function () {
			var e = new t({
				busy: false,
				delay: 0,
				lineItemListTitle: this.getResourceBundle().getText("detailLineItemTableHeading"),
				message:""
			});
			this.getRouter().getRoute("object").attachPatternMatched(this._onObjectMatched, this);
			this.setModel(e, "detailView");
			this.getOwnerComponent().getModel().metadataLoaded().then(this._onMetadataLoaded.bind(this))
		},
		onShareEmailPress: function () {
			var e = this.getModel("detailView");
			sap.m.URLHelper.triggerEmail(null, e.getProperty("/shareSendEmailSubject"), e.getProperty("/shareSendEmailMessage"))
		},
		onApprove: function (e) {
			var t = !!this.getView().$().closest(".sapUiSizeCompact").length;
		/*	n.show("Do you want to Approve Invoice?", {
				title: "Approve",
				actions: [n.Action.OK, n.Action.CANCEL],
				onClose: this.onApproveAction.bind(this),
				styleClass: t ? "sapUiSizeCompact" : ""
			})*/
			var box = new sap.m.VBox({
      items: [
        new sap.m.Text({
          text: "Do you want to Approve Service Entry Sheet?"
        }),
        new sap.m.TextArea({
          value: '{/message}',
          width:'100%',
          growing:true
        }).addStyleClass('textarea')
      ]
    });
    box.setModel(this.getModel('detailView'));
  
			n.show(box, {
				title: "Approve",
				actions: [n.Action.OK, n.Action.CANCEL],
				onClose: this.onApproveAction.bind(this),
				styleClass: t ? "sapUiSizeCompact" : ""
			})
		},
		onApproveAction: function (e) {
		
			if (e === "OK") {
				var t = this;
				var i = this.getView().getModel();
				var viewModel1 = this.getModel("detailView");
				viewModel1.setProperty("/busy", true);
				i.callFunction("/ApplyDecision", {
					method: "POST",
					urlParameters: {
						WorkItemID: this.workitemid,
						DecisionKey: "001",
						Comment: this.getModel("detailView").getProperty("/message")
					},
					success: function (e, i) {
						viewModel1.setProperty("/busy", false);
						if (e.ActionsSuccessfull === "X") {
							o.show("Service Entry Sheet Approved");
							//t.getRouter().navTo("master", true);//Today
							var r = t.getOwnerComponent();
							var s = r.oListSelector._oList;
							var a = s.getBinding("items");
							a.refresh(true);  
							debugger;
							// Replace the old promise with a new one for the next load
							r.oListSelector.oWhenListLoadingIsDone = new Promise(function (resolve,reject) {
       							 a.attachEventOnce("dataReceived", function () {
								if(true){
									 resolve({ list: s }); 
									}else
										{ reject({}); }
           						 
								 
       							 });
    							});
						    r.oListSelector.oWhenListLoadingIsDone.then(function(result){
								var aItems = result.list.getItems();
								if (aItems.length > 0) {
            							var oFirstItem = aItems[0];
            							r.getRouter().navTo("object", {
											objectId1: oFirstItem.getBindingContext().getProperty("WorkitemID"),
											objectId2: oFirstItem.getBindingContext().getProperty("SesNumber"),
										}, true);
        						}else {
									r.getRouter().getTargets().display("detailNoObjectsAvailable");
								}
							}.bind(this)).catch(function(error){}); 
							//----------------------
																																																																																
			
						} else {
							n.error(e.MsgToUsr)
						}
						
					},
					error: function (e) {
						viewModel1.setProperty("/busy", false);
						n.error("Error Occured")
					}
				})
				t.getModel("detailView").setProperty("/message","");
			}
		},
		onReject: function (e) {
			var t = !!this.getView().$().closest(".sapUiSizeCompact").length;
		/*	n.show("Do you want to Reject Invoice?", {
				title: "Reject",
				actions: [n.Action.OK, n.Action.CANCEL],
				onClose: this.onRejectAction.bind(this),
				styleClass: t ? "sapUiSizeCompact" : ""
			})*/
			
						var box = new sap.m.VBox({
      items: [
        new sap.m.Text({
          text: "Do you want to Reject Service Entry Sheet?"
        }),
        new sap.m.TextArea({
          value: '{/message}',
           width:'100%',
          growing:true
        }).addStyleClass('textarea')
      ]
    });
     box.setModel(this.getModel('detailView'));
    
    n.show(box, {
				title: "Reject",
				actions: [n.Action.OK, n.Action.CANCEL],
				onClose: this.onRejectAction.bind(this),
				styleClass: t ? "sapUiSizeCompact" : ""
			})
    
    
		},
		onRejectAction: function (e) {
			if (e === "OK") {
				var t = this;
				var i = this.getView().getModel();
				var viewModel1 = this.getModel("detailView");
				viewModel1.setProperty("/busy", true);
				i.callFunction("/ApplyDecision", {
					method: "POST",
					urlParameters: {
						WorkItemID: this.workitemid,
						DecisionKey: "002",
						Comment: this.getModel("detailView").getProperty("/message")
					},
					success: function (e, i) {
						viewModel1.setProperty("/busy", false);
						if (e.ActionsSuccessfull === "X") {
							o.show("Service Entry Sheet Rejected");
							//t.getRouter().navTo("master", true);
							var r = t.getOwnerComponent();
							var s = r.oListSelector._oList;
							var a = s.getBinding("items");
							a.refresh(true)
								// Replace the old promise with a new one for the next load
							r.oListSelector.oWhenListLoadingIsDone = new Promise(function (resolve, reject) {
       							 a.attachEventOnce("dataReceived", function () {
           						 resolve({ list: s });
       							 });
    							});
						    r.oListSelector.oWhenListLoadingIsDone.then(function(result){
								var aItems = result.list.getItems();
								if (aItems.length > 0) {
            							var oFirstItem = aItems[0];
            							r.getRouter().navTo("object", {
											objectId1: oFirstItem.getBindingContext().getProperty("WorkitemID"),
											objectId2: oFirstItem.getBindingContext().getProperty("SesNumber"),
										}, true);
        						}else {
									r.getRouter().getTargets().display("detailNoObjectsAvailable");
								}
							}.bind(this));

						} else {
							n.error(e.MsgToUsr)
						}
					},
					error: function (e) {
						n.error("Error Occured")
					}
				})
					t.getModel("detailView").setProperty("/message","");
			}
		},
		onforward: function (e) {},
		onAttchDownload: function (e) {
			var t = e.getParameter("listItem").getBindingContext().getPath();
			var i = this.getModel();
			window.open("/sap/opu/odata/sap/ZSES_APPROVAL_SERVICES_SRV" + t + "/$value","_blank")
		},
		onShareInJamPress: function () {
			var e = this.getModel("detailView"),
				t = sap.ui.getCore().createComponent({
					name: "sap.collaboration.components.fiori.sharing.dialog",
					settings: {
						object: {
							id: location.href,
							share: e.getProperty("/shareOnJamTitle")
						}
					}
				});
			t.open()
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
		_onObjectMatched: function (oEvent) {
			
			var workitemid = oEvent.getParameter("arguments").objectId1;
			var sesnumber = oEvent.getParameter("arguments").objectId2;
			this.workitemid = workitemid;
			this.sesnumber = sesnumber;
			this.getModel().metadataLoaded().then(function () {
				var oKey = this.getModel().createKey("WorkflowTaskCollectionSet", {
					WorkitemID: this.workitemid,
					SesNumber:this.sesnumber
				});
				this._bindView("/" + oKey + "/NavWorkItemToHeader")
			}.bind(this))
		},
		_bindView: function (entityPath) {

			var t = this.getModel("detailView");
			t.setProperty("/busy", false);
			this.getView().bindElement({
				path: entityPath,
				parameters: {
					expand: "NavHeaderToItem,NavHeaderToAttachments"
				},
				events: {
					change: this._onBindingChange.bind(this),
					dataRequested: function () {
						t.setProperty("/busy", true)
					},
					dataReceived: function () {
						t.setProperty("/busy", false)
					}
				}
			})
		},
		_onBindingChange: function () {
			var e = this.getView(),
				t = e.getElementBinding();
			if (!t.getBoundContext()) {
				this.getRouter().getTargets().display("detailObjectNotFound");
				this.getOwnerComponent().oListSelector.clearMasterListSelection();
				return
			}
			debugger;
			var i = t.getPath();
			var o = i.substring(0, i.lastIndexOf("/"));
			var n = this.getResourceBundle();
			var	r = e.getModel().getObject(o);
			if(r !== undefined){
				var s = r.WorkitemID;
				var a = r.InvoiceNo;
				var l = this.getModel("detailView");
			this.getOwnerComponent().oListSelector.selectAListItem(o);
			l.setProperty("/saveAsTileTitle", n.getText("shareSaveTileAppTitle", [a]));
			l.setProperty("/shareOnJamTitle", a);
			l.setProperty("/shareSendEmailSubject", n.getText("shareSendEmailObjectSubject", [s]));
			l.setProperty("/shareSendEmailMessage", n.getText("shareSendEmailObjectMessage", [a, s, location.href]))
			}
		
		},
		_onMetadataLoaded: function () {
			var e = this.getView().getBusyIndicatorDelay(),
				t = this.getModel("detailView"),
				i = this.byId("lineItemsList"),
				o = i.getBusyIndicatorDelay();
			t.setProperty("/delay", 0);
			t.setProperty("/lineItemTableDelay", 0);
			i.attachEventOnce("updateFinished", function () {
				t.setProperty("/lineItemTableDelay", o)
			});
			t.setProperty("/busy", true);
			t.setProperty("/delay", e)
		},
		onLineItemSelection:function(oEvent){
			var e = !a.system.phone;
			var oContext = oEvent.getSource().getBindingContext();
	
					
			this.getRouter().navTo("object2", {
				objectId1: oContext.getProperty("WorkitemID"),
				objectId2: oContext.getProperty("SesNumber"),
				objectId3: oContext.getProperty("PackageNo"),
				objectId4: oContext.getProperty("Line"),
			}, e)
		}
	})
});