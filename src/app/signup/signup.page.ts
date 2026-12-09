import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { CommonService } from "../common/common.service";
import { ApiService } from "../services/api/api.service";
import { config } from "../config";
import * as $ from "jquery";
import { GooglePlus } from "@ionic-native/google-plus/ngx";
import { GlobalFooService } from "../services/globalFooService.service";
import { Facebook, FacebookLoginResponse } from "@ionic-native/facebook/ngx";
import { FCM } from "cordova-plugin-fcm-with-dependecy-updated/ionic/ngx";
@Component({
  selector: "app-signup",
  templateUrl: "./signup.page.html",
  styleUrls: ["./signup.page.scss"],
})
export class SignupPage implements OnInit {
  first_name: any;
  last_name: any;
  email: any;
  phone: any;
  password: any;
  password_regex: any;
  hide_social_connect = 1;
  reg_exp: any;
  deviceToken: any;
  phone_regex: any;
  terms=false;
  passwordType: string = "password";
  is_submit: boolean = false;
  errors: any = ["", null, undefined];
  isLoggedIn = false;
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
    private fb: Facebook,
    private globalFooService: GlobalFooService,
    private googlePlus: GooglePlus,
    public api: ApiService,
    private common: CommonService
  ) {
    this.reg_exp =
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    this.phone_regex = /^[0-9]*$/;
    this.password_regex =
      /^(?=.*?[A-Z])(?=(.*[a-z]){1,})(?=(.*[\W]){1,})(?!.*\s).{8,}$/i;

    fb.getLoginStatus()
      .then((res) => {
        console.log(res.status);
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
  hidePassword() {
    this.passwordType = "password";
  }

  showPassword() {
    this.passwordType = "text";
  }
  ionViewDidEnter() {
    this.fcm.getToken().then((token) => {
      this.deviceToken = token;
    });
    this.fcm.onTokenRefresh().subscribe(token => {
      this.deviceToken = token;
    });

    this.api.post("social_connect_detail", "", "").subscribe(
      (result) => {
        var res;
        res = result;
        console.log("nw: ", res);
        this.common.stopLoading();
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
  goTo(url) {
    //this.addopp = !this.addopp;
    //window.location.href = url;
    window.open(url, '_blank');
  }
  signup() {
    this.is_submit = true;
    if (
      this.errors.indexOf(this.email) >= 0 ||
      !this.reg_exp.test(String(this.email).toLowerCase()) ||
      !this.phone_regex.test(this.phone) ||
      !this.password_regex.test(this.password) ||
      this.errors.indexOf(this.last_name) >= 0 ||
      this.errors.indexOf(this.phone) >= 0 ||
      this.errors.indexOf(this.password) >= 0 ||
      this.terms == false
      // || this.errors.indexOf(this.cpassword) >= 0
      // || this.password!=this.cpassword
    ) {
      return false;
    } else {
      const frmData = new FormData();

      frmData.append("first_name", this.first_name);
      frmData.append("last_name", this.last_name);
      frmData.append("phone", this.phone);
      frmData.append("email", this.email);
      frmData.append("password", this.password);
      frmData.append("device_token", this.deviceToken);
      this.common.presentLoading();
      this.api.post("do_signup", frmData, "").subscribe(
        (result) => {
          this.common.stopLoading();
          var res;
          res = result;
          if (res.status == 1) {
            this.common.presentToast("Registered successfully.", "success");
            var userId = this.api.encryptData(res.data.id, config.ENC_SALT);
            localStorage.setItem("userid", res.data.id);
            localStorage.setItem("user_token", userId);
            localStorage.setItem("is_logged_in", "true");
            this.globalFooService.publishSomeData({
              foo: { data: res.data },
            });
            this.api.navCtrl.navigateRoot("/after-signup");
          } else if (res.status == 2) {
            this.common.presentToast(
              "Email address already exists. Please try again.",
              "danger"
            );
          } else {
            this.common.presentToast(
              "Error while performing action, please try later.",
              "danger"
            );
          }
        },
        (err) => {}
      );
    }
  }
}
