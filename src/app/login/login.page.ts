import { Component, OnInit } from "@angular/core";
import { ApiService } from "../services/api/api.service";
import { GooglePlus } from "@ionic-native/google-plus/ngx";
import { CommonService } from "../common/common.service";
import { GlobalFooService } from "../services/globalFooService.service";
import { config } from "../config";
import * as $ from "jquery";
import { Facebook, FacebookLoginResponse } from "@ionic-native/facebook/ngx";
// import OneSignal from 'onesignal-cordova-plugin';
import { FCM } from "cordova-plugin-fcm-with-dependecy-updated/ionic/ngx";
@Component({
  selector: "app-login",
  templateUrl: "./login.page.html",
  styleUrls: ["./login.page.scss"],
})
export class LoginPage implements OnInit {
  hideMe = false;
  reg_exp: any;
  email: any;
  forgot_email: any;
  hide_social_connect = 1;
  password: any;
  passwordType: string = "password";
  errors: any = ["", null, undefined];
  is_submit: boolean = false;
  is_submit_forgot: boolean = false;
  isLoggedIn = false;
  deviceToken: any;
  onseSignalAppId: string = '636ad259-289d-45a1-8ccd-f1c0a98282b5';
  googleProjectId: string = 'nerdwise-app';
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

  constructor(
     private fcm: FCM,
    //public oneSignal: OneSignal,
    private fb: Facebook,
    private googlePlus: GooglePlus,
    private globalFooService: GlobalFooService,
    public api: ApiService,
    private common: CommonService
  ) {
    this.reg_exp =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

    fb.getLoginStatus()
      .then((res) => {
        console.log(res.status);
        if (res.status === "connected") {
          this.logout();
          //this.isLoggedIn = true;
        } else {
          this.isLoggedIn = false;
        }
      })
      .catch((e) => console.log(e));
  }
  fbLogin() {
    this.fb
      .login(["public_profile", "email"])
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
        console.log(res);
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
        console.log(e);
      });
  }
  logout() {
    this.fb
      .logout()
      .then((res) => (this.isLoggedIn = false))
      .catch((e) => console.log("Error logout from Facebook", e));
  }

  ngOnInit() {}
  hidePassword() {
    this.passwordType = "password";
  }
  ionViewDidEnter() {
    

    // OneSignal.getDeviceState((resp: any) => {
    //   const osUser: any = resp;
    //   console.log(osUser);
    //  });
  
    this.fb.getLoginStatus()
      .then((res) => {
        console.log(res.status);
        if (res.status === "connected") {
          this.logout();
          //this.isLoggedIn = true;
        } else {
          this.isLoggedIn = false;
        }
      })
      .catch((e) => console.log(e));
    try {
      this.fcm.getToken().then((token) => {
        this.deviceToken = token;
      });
      this.fcm.onTokenRefresh().subscribe(token => {
        this.deviceToken = token;
      });
    } catch (e) {
      console.log('FCM not available (browser):', e);
    }

    this.api.post("social_connect_detail", "", "").subscribe(
      (result) => {
        var res;
        res = result;
        console.log("nw: ", res);
       // this.common.stopLoading();
        // console.log(res);
        if (res.status == 1) {
          this.hide_social_connect = res.social_connect_detail;
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger");
        }
      },
      (err) => {}
    );
  }
  showPassword() {
    this.passwordType = "text";
  }
  hide() {
    this.hideMe = !this.hideMe;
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
  login() {
    this.is_submit = true;
    if (
      this.errors.indexOf(this.email) >= 0 ||
      !this.reg_exp.test(String(this.email).toLowerCase()) ||
      this.errors.indexOf(this.password) >= 0
    ) {
      return false;
    } else {
      const frmData = new FormData();
      frmData.append("email", this.email);
      frmData.append("password", this.password);
      frmData.append("device_token", this.deviceToken);
      this.is_submit = false;
      this.common.presentLoading();
      this.api.post("do_login", frmData, "").subscribe(
        (result) => {
          this.common.stopLoading();
          var res;
          res = result;
          if (res.status == 1) {
            var userId = this.api.encryptData(res.data.id, config.ENC_SALT);
            localStorage.setItem("userid", res.data.id);
            localStorage.setItem("user_token", userId);
            localStorage.setItem("is_logged_in", "true");
            this.globalFooService.publishSomeData({
              foo: { data: res.data },
            });
            this.api.navCtrl.navigateRoot("/home");
            // this.router.navigate(['/home']);
            // this.api.navCtrl.navigateRoot('tabs/pickup');
            this.common.presentToast("Logged in successfully.", "success");
          } else if (res.status == 3) {
            this.common.presentToast(
              "Please verify your email address.",
              "danger"
            );
          } else if (res.status == 2) {
            this.common.presentToast("Your account is de-activated.", "danger");
          } else {
            this.common.presentToast("Invalid credentials.", "danger");
          }
        },
        (err) => {}
      );
    }
  }
  forgotPassword() {
    this.is_submit_forgot = true;

    if (
      this.errors.indexOf(this.forgot_email) >= 0 ||
      !this.reg_exp.test(String(this.forgot_email).toLowerCase())
    ) {
      return false;
    } else {
      this.is_submit_forgot = false;
      const frmData = new FormData();
      frmData.append("email", this.forgot_email);
      this.common.presentLoading();
      this.api.post("forgot_password", frmData, "").subscribe(
        (result) => {
          this.common.stopLoading();
          var res;
          res = result;
          if (res.status == 1) {
            this.forgot_email = "";
            this.hideMe = !this.hideMe;
            this.common.presentToast(
              "An email has been sent to your given email address. Click on the link in the email to reset your password. If you cannot find the email, please check your Spam or Junk box.",
              "success"
            );
          } else if (res.status == 2) {
            this.common.presentToast(
              "This email address is not registered with us. Please enter the registered email address only.",
              "danger"
            );
          } else {
            this.common.presentToast(
              "Error while performing action. Please try again later.",
              "danger"
            );
          }
        },
        (err) => {}
      );
    }
  }
}
