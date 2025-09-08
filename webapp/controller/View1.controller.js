sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Theming"
], (Controller, MessageToast, JSONModel, Theming) => {
    "use strict";


    return Controller.extend("app001.controller.View1", {
        onInit() {
            // create a name model to share data across pages in this view.
            var oUserModel = new JSONModel({
                name: "",
                authenticated: false
            });
            this.getView().setModel(oUserModel, "user");

        },

        onMenuItem: function (oEvent) {
            var oItem = oEvent.getParameter("item");
            if (!oItem) {
                MessageToast.show("No Item");
                return;
            }
            var sKey = oItem && oItem.getKey ? oItem.getKey() : "";
            var sText = oItem && oItem.getText ? oItem.getText() : "";
            if (!sKey && oItem && oItem.data) {
                sKey = oItem.data("action") || oItem.data("action1") || oItem.data("action2") || oItem.data("action3") || "";
            }
            console.log("menu selected:", { key: sKey, text: sText});

            if (!sKey) {
                MessageToast.show("No actions");
                return;
            }

            switch (sKey || sText) {
                // case "onPref": this.onPref();
                // break;

                case "onThemeMH": this._setTheme("sap_horizon");
                MessageToast.show("Theme: Morning Horizon");
                break;

                case "onThemeEve": this._setTheme("sap_horizon_dark");
                MessageToast.show("Theme: Evening Horizon");
                break;

                case "onThemeQL": this._setTheme("sap_fiori_3");
                MessageToast.show("Theme: Quartz Light");
                break;

                case "onThemeQD": this._setTheme("sap_fiori_3_dark");
                MessageToast.show("Theme: Quartz Dark");
                break;

                default: MessageToast.show("Unknown action: " + sKey);
            }
        },

        // onPref: function () {
        //     MessageToast.show("Open Preferences Dialog");
        // },

        _setTheme: function (sThemeId) {
            Theming.setTheme(sThemeId);
        },

        loginButton: function () {
            var oView = this.getView();
            let oUser = oView.byId("_IDGenInput")
            const sUser = oUser.getValue();
            let oPass = oView.byId("_IDGenInput1")
            const sPass = oPass.getValue();
            console.log("login fired......");


            // alert(`Username: ${username} passowrd : ${password}`);
            // alert('Username:'+sUser+'\nPassword:'+sPass);

            // var oRouter = sap.ui.core.UIComponent.getRouterFor(this);
            // var oRouter = this.getOwnerComponent().getRouter();
            // oRouter.navTo("TargetDashboard");  //the route name from manifest.json

            //update the shared model to dashboard to bind to it.
            var oUserModel = this.getView().getModel("user");
            oUserModel.setData({name: sUser, authenticated: true});

            var oDash = this.byId("_IDGenNavContainer");
            oDash.to(this.byId("dashBoard").setVisible(true), "slide");
            MessageToast.show("Welcome "+ sUser);
        },

        onBack: function () {
            var oLog = this.byId("_IDGenNavContainer");
            oLog.to(this.byId("page").setVisible(true));
        },

        onOpenToDos: function () {
            var oTodo = this.byId("_IDGenNavContainer");
            oTodo.to(this.byId("todoPage").setVisible(true));
        },

        onBackToDashboard: function () {
            var oDash = this.byId("_IDGenNavContainer");
            oDash.to(this.byId("dashBoard").setVisible(true));
        }
    });
});
