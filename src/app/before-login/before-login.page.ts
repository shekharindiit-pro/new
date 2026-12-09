import { Component, OnInit } from "@angular/core";
import { GooglePlus } from "@ionic-native/google-plus/ngx";
import { CommonService } from "../common/common.service";
import { ApiService } from "../services/api/api.service";
import { config } from "../config";
import { GlobalFooService } from "../services/globalFooService.service";
import { Facebook, FacebookLoginResponse } from "@ionic-native/facebook/ngx";
import { FCM } from "cordova-plugin-fcm-with-dependecy-updated/ionic/ngx";
@Component({
  selector: "app-before-login",
  templateUrl: "./before-login.page.html",
  styleUrls: ["./before-login.page.scss"],
})
export class BeforeLoginPage implements OnInit {
  isLoggedIn = false;
  deviceToken: any;
  hide_social_connect = 1;
  users = {
    id: "",
    name: "",
    email: "",
    picture: {
      data: {
        url: "",
      },
    },
  };
  userData: any = {};
  error_noti: any;

  constructor(
    private fcm: FCM,
    private fb: Facebook,
    private globalFooService: GlobalFooService,
    private googlePlus: GooglePlus,
    private common: CommonService,
    public api: ApiService
  ) {
    fb.getLoginStatus()
      .then((res) => {
        if (res.status === "connect") {
          //this.isLoggedIn = true;
          this.logout();
        } else {
          this.isLoggedIn = false;
        }
      })
      .catch((e) => console.log(e));
  }

  ngOnInit() {}
  ionViewDidEnter() {
    this.fcm.getToken().then((token) => {
      this.deviceToken = token;
    });
    this.fcm.onTokenRefresh().subscribe(token => {
      this.deviceToken = token;
    });
    const frmData = new FormData();
    this.api.post("social_connect_detail", "", "").subscribe(
      (result) => {
        var res;
        res = result;
        this.common.stopLoading();
        if (res.status == 1) {
          this.hide_social_connect = res.social_connect_detail;
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger");
        }
      },
      (err) => {}
    );
  }
  fbLogin() {
    this.fb
      .login(["public_profile", "user_friends", "email"])
      .then((res) => {
        console.log("the res:", res);
        if (res.status === "connected") {
          this.isLoggedIn = true;
          this.getUserDetail(res.authResponse.userID);
        } else {
          this.isLoggedIn = false;
        }
      })
      .catch((e) => {
        console.log(e);
        this.common.presentToast(e, "danger");
      });
  }
  getUserDetail(userid: any) {
    this.fb
      .api("/" + userid + "/?fields=id,email,name,picture", ["public_profile"])
      .then((res) => {
        this.users = res;
        const frmData = new FormData();
        frmData.append("first_name", this.users?.name.split(" ")[0]);
        frmData.append("last_name", this.users?.name.split(" ")[1]);
        frmData.append("email", this.users?.email);
        frmData.append("provider", "facebook");
        frmData.append("provider_id", this.users?.id);
        frmData.append("device_token", this.deviceToken);
        this.common.presentLoading();
        this.api.post("check_social_login", frmData, "").subscribe(
          (result) => {
            this.common.stopLoading();
            var res;
            res = result;
            if (res.status == 1 || res.status == 2) {
              var userId = this.api.encryptData(res.data.id, config.ENC_SALT);
              localStorage.setItem("userid", res.data.id);
              localStorage.setItem("user_token", userId);
              localStorage.setItem("is_logged_in", "true");
              this.globalFooService.publishSomeData({
                foo: { data: res.data },
              });
              this.api.navCtrl.navigateRoot("/home");
              this.common.presentToast("Logged in successfully.", "success");
            } else if (res.status == 3) {
              this.common.presentToast(
                "Please verify your email address.",
                "danger"
              );
            } else {
              this.common.presentToast("Invalid credentials.", "danger");
            }
          },
          (err) => {}
        );
      })
      .catch((e) => {
        this.common.presentToast(e, "danger");
      });
  }
  logout() {
    this.fb
      .logout()
      .then((res) => (this.isLoggedIn = false))
      .catch((e) => console.log("Error logout from Facebook", e));
  }
  googleSignIn() {
    this.googlePlus.disconnect();
    this.googlePlus
      .login({})
      .then((result) => {
        this.userData = result;
        const frmData = new FormData();
        frmData.append("first_name", this.userData?.givenName);
        frmData.append("last_name", this.userData?.familyName);
        frmData.append("email", this.userData?.email);
        frmData.append("provider", "google");
        frmData.append("provider_id", this.userData?.userId);
        frmData.append("device_token", this.deviceToken);
        this.common.presentLoading();
        this.api.post("check_social_login", frmData, "").subscribe(
          (result) => {
            this.common.stopLoading();
            var res;
            res = result;
            if (res.status == 1 || res.status == 2) {
              var userId = this.api.encryptData(res.data.id, config.ENC_SALT);
              localStorage.setItem("userid", res.data.id);
              localStorage.setItem("user_token", userId);
              localStorage.setItem("is_logged_in", "true");
              this.globalFooService.publishSomeData({
                foo: { data: res.data },
              });
              this.common.presentToast("Logged in successfully.", "success");
              
              if(res.status == 1){
                this.api.navCtrl.navigateRoot("/after-signup");
              }else{
                this.api.navCtrl.navigateRoot("/home");
              }
            } else if (res.status == 3) {
              this.common.presentToast(
                "Please verify your email address.",
                "danger"
              );
            } else {
              this.common.presentToast("Invalid credentials.", "danger");
            }
          },
          (err) => {}
        );
      })
      .catch((err) => {
        this.userData = `Error ${JSON.stringify(err)}`;
        if (!(JSON.stringify(err) == "12501")) {
          this.common.presentToast(this.userData, "danger");
        }
      });
  }
}
