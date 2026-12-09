import { Component, OnInit } from "@angular/core";
import { ApiService } from "../services/api/api.service";
import { ModalController } from '@ionic/angular';
import { config } from "../config";
import { CommonService } from "../common/common.service";
import * as $ from "jquery";
@Component({
  selector: "app-manage-profile2",
  templateUrl: "./manage-profile2.page.html",
  styleUrls: ["./manage-profile2.page.scss"],
})
export class ManageProfile2Page implements OnInit {
  logged_in_user_id: any;
  logged_in_user_data: any;
  images_url = config.IMAGES_URL;
  main_web_url = config.MAIN_LINK;
  errors: any = ["", null, undefined];
  checkBoxList: any;
  isCheckedNoNoti = true;
  display_refresh_btn = false;
  woodpeckerApiKey = "";
  woodpeckeraddedkey = "";
  is_submit: boolean = false;
  hideMe = false;

  constructor(public api: ApiService, private common: CommonService, public modalController: ModalController) {
    this.checkBoxList = [
      {
        label:" Real time alerts (when a prospect reaches a score of 5+ or clicks on a URL)",
        label1:" (when a prospect reaches a score of 5+ or clicks on a URL)",
        value: "1",
        isChecked: false,
      },
      {
        label: " Daily digests (snapshot of new activities within 24 hours)",
        value: "1",
        isChecked: false,
      },
      {
        label: " Weekly digests (snapshot of new activities from the previous week)",
        value: "1",
        isChecked: false,
      },
    ];
  }
  

  hide() {
    this.hideMe = !this.hideMe;
  }

  checkEvent() {
    const totalItems = this.checkBoxList.length;
    let checked = 0;
    this.checkBoxList.map((obj) => {
      if (obj.isChecked) checked++;
    });
    if (checked > 0 && checked < totalItems) {
      //If even one item is checked but not all
      this.isCheckedNoNoti = false;
    } else if (checked == totalItems) {
      //If all are checked
      this.isCheckedNoNoti = false;
    } else {
      //If none is checked
      this.isCheckedNoNoti = true;
    }
  }
  checkEventNoti() {
    if (this.isCheckedNoNoti == true) {
      this.checkBoxList.map((obj) => {
        obj.isChecked = false;
      });
    }
  }
  ngOnInit() {}
  save_notification_info() {
    var check = 0;
    const frmData = new FormData();
    frmData.append(
      "id",
      this.api.decryptData(localStorage.getItem("user_token"), config.ENC_SALT)
    );
    this.checkBoxList.map((obj) => {
      if (check == 0) {
        if (obj.isChecked == true) {
          frmData.append("activity_create_noti", "1");
        }
      } else if (check == 1) {
        if (obj.isChecked == true) {
          frmData.append("activity_create_noti_day", "1");
        }
      } else {
        if (obj.isChecked == true) {
          frmData.append("activity_create_noti_week", "1");
        }
      }
      check++;
    });
    if (this.isCheckedNoNoti == true) {
      frmData.append("no_notification", "1");
    }
    this.common.presentLoading();
    this.api.post("save_noti_info", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        if (res.status == 1) {
          this.common.presentToast("Setting updated successfully.", "success");
        } else {
          this.common.presentToast(
            "Whoops looks like something went wrong.",
            "danger"
          );
        }
      },
      (err) => {}
    );
  }
  connect_woodpecker() {
    this.is_submit = true;
    if (this.errors.indexOf(this.woodpeckerApiKey) >= 0) {
      return false;
    } else {
      const frmData = new FormData();
      frmData.append(
        "id",
        this.api.decryptData(
          localStorage.getItem("user_token"),
          config.ENC_SALT
        )
      );
      frmData.append("apikey", this.woodpeckerApiKey);
      this.common.presentLoading();
      this.api.post("do_woodpecklogin", frmData, "").subscribe(
        (result) => {
          this.common.stopLoading();
          this.is_submit = false;
          var res;
          res = result;
          if (res.status == 1 || res.status == 2) {
            this.common.presentToast(
              "Account connected successfully.",
              "success"
            );
            this.woodpeckeraddedkey = this.woodpeckerApiKey;
          } else if (res.status == 3) {
            this.common.presentToast(
              "This key is already used in another account. Please remove from there first.",
              "danger"
            );
          } else {
            this.common.presentToast(
              "Invalid credentials. " + res.mesg,
              "danger"
            );
          }
        },
        (err) => {}
      );
    }
  }
   deleteUser() {
      const frmData = new FormData();
      frmData.append(
        "id",
        this.api.decryptData(
          localStorage.getItem("user_token"),
          config.ENC_SALT
        )
      );
      this.common.presentLoading();
      this.api.post("delete_user_account", frmData, "").subscribe(
        (result) => {
          this.common.stopLoading();
          var res;
          res = result;
          if (res.status == 1) {
            this.common.presentToast(
              "Account deleted successfully.",
              "success"
            );
            localStorage.setItem("is_logged_in", "false");
            localStorage.removeItem("userid");
            this.api.navCtrl.navigateRoot("/login");
          } else {
              this.common.presentToast(
              "Whoops looks like something went wrong.",
              "danger"
            );
          }
        },
        (err) => {}
      );
    
  }
  ionViewDidEnter() {
    this.logged_in_user_id = this.api.decryptData(
      localStorage.getItem("user_token"),
      config.ENC_SALT
    );
    const frmData = new FormData();
    frmData.append("id", this.logged_in_user_id);
    this.common.presentLoading();
    this.api.post("get_user_setting_details", frmData, "").subscribe(
      (result) => {
        var res;
        this.common.stopLoading();
        res = result;
        if (res.status == 1) {
          this.logged_in_user_data = res.data;
          this.woodpeckerApiKey = res.apikey;
          this.woodpeckeraddedkey = res.apikey;
          if(res.display_refresh_btn == 1){
            this.display_refresh_btn = true;
          }
          if (this.errors.indexOf(res.notification_data) == -1) {
            if (res.notification_data.no_notification == 1) {
              this.isCheckedNoNoti = true;
            } else {
              this.isCheckedNoNoti = false;
            }
            var check = 0;
            this.checkBoxList.map((obj) => {
              if (check == 0) {
                if (res.notification_data.activity_create_noti == 1) {
                  obj.isChecked = true;
                } else {
                  obj.isChecked = false;
                }
              } else if (check == 1) {
                if (res.notification_data.activity_create_noti_day == 1) {
                  obj.isChecked = true;
                } else {
                  obj.isChecked = false;
                }
              } else {
                if (res.notification_data.activity_create_noti_week == 1) {
                  obj.isChecked = true;
                } else {
                  obj.isChecked = false;
                }
              }
              check++;
            });
          }
        } else {
          this.common.presentToast(
            "Whoops looks like something went wrong.",
            "danger"
          );
        }
      },
      (err) => {}
    );
  }
  isEmpty(val) {
    if (typeof val !== "undefined" && val) {
      return false;
    } else {
      return true;
    }
  }
  refreshApiKey(){
    const frmData = new FormData();
    frmData.append("id", this.logged_in_user_id);
    this.common.presentLoading();
    this.api.post("refreshApiKey", frmData, "").subscribe(
      (result) => {
        var res;
        this.common.stopLoading();
        res = result;
        if (res.status == 1) {
          this.common.presentToast("Your API Key has successfully been refreshed.", "success");
          this.display_refresh_btn = false;
        } else {
          this.common.presentToast(
            "Whoops looks like something went wrong.",
            "danger"
          );
        }
      },
      (err) => {}
    );
  }
  logout() {
    const frmData = new FormData();
    frmData.append("id", this.logged_in_user_id);
    this.common.presentLoading();
    this.api.post("logout", frmData, "").subscribe(
      (result) => {
        var res;
        this.common.stopLoading();
        res = result;
        if (res.status == 1) {
          localStorage.setItem("is_logged_in", "false");
          localStorage.removeItem("userid");
          this.common.presentToast("Logout successfully.", "success");
          this.api.navCtrl.navigateRoot("/login");
        } else {
          this.common.presentToast(
            "Whoops looks like something went wrong.",
            "danger"
          );
        }
      },
      (err) => {}
    );
  }
}
