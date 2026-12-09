import { Component, OnInit } from "@angular/core";
import { CommonService } from "../common/common.service";
import { ApiService } from "../services/api/api.service";
import { Router, ActivatedRoute } from "@angular/router";
import { CallNumber } from "@ionic-native/call-number/ngx";
import { config } from "../config";
@Component({
  selector: "app-activity-details",
  templateUrl: "./activity-details.page.html",
  styleUrls: ["./activity-details.page.scss"],
})
export class ActivityDetailsPage implements OnInit {
  activity_id: any;
  errors: any = ["", null, undefined];
  logged_in_user_id: any;
  ruless: any;
  prospectNotes: any;
  prospect_info: any;
  prospect_id: any;
  prospect_email: any;
  opportunity_added = 0;
  completed = 0;
  constructor(
    private callNumber: CallNumber,
    public activatedRoute: ActivatedRoute,
    public api: ApiService,
    private common: CommonService
  ) {
    this.activity_id = activatedRoute.snapshot.paramMap.get("id");
  }

  ngOnInit() {}
  action(val) {
    window.location.href = val;
  }
  // callDialer(number){
  //   this.callNumber.callNumber(number, true)
  //   .then(res => console.log('Launched dialer!', res))
  //   .catch(err => console.log('Error launching dialer', err));
  // }
  callDialer(number, item) {
    this.common.presentLoading();
    const frmData = new FormData();
    frmData.append("id", this.logged_in_user_id);
    frmData.append("name", item.first_name + " " + item.last_name);
    frmData.append("email", item.email);
    frmData.append("title", item.title);
    frmData.append("company", item.company);
    frmData.append("number", item.phone);
    frmData.append("prospect_id", item.id);
    this.api.post("save-call-history", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        if (res.status == 1) {
          this.callNumber
            .callNumber(number, true)
            .then((res) => console.log("Launched dialer!", res))
            .catch((err) => console.log("Error launching dialer", err));
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger");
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
    frmData.append("rule_id", this.activity_id);
    this.common.presentLoading();
    this.api.post("rule-details", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        if (res.status == 1) {
          this.ruless = res.ruless;
          console.log(res);
          if (this.ruless.woodpeck_rule == 1) {
            this.prospectNotes = res.prospectNotes;
            this.prospect_info = res.prospect_info;
            this.opportunity_added = res.is_fav;
            this.completed = res.is_completed;
            this.prospect_id = this.prospect_info?.prospect_id;
            this.prospect_email = this.prospect_info?.prospect_email;
          }
        } else if (res.status == 0) {
          this.common.presentToast(res.message, "danger");
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger");
        }
      },
      (err) => {}
    );
  }
  completeActivity(rule_id) {
    const frmData = new FormData();
    frmData.append("id", this.logged_in_user_id);
    frmData.append("rule_id", rule_id);
    this.common.presentLoading();
    this.api.post("mark_complete", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        if (res.status == 1) {
          this.completed = 1;
          this.common.presentToast(
            "Activity completed successfully.",
            "success"
          );
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger");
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
  addRemoveFav() {
    const frmData = new FormData();
    frmData.append("id", this.logged_in_user_id);
    if (!this.isEmpty(this.prospect_id)) {
      frmData.append("prospect_id", this.prospect_id);
    } else if (!this.isEmpty(this.prospect_email)) {
      frmData.append("prospect_email", this.prospect_email);
    }
    this.common.presentLoading();
    this.api.post("make_fav_prospect", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        if (res.status == 1) {
          if (this.opportunity_added == 0) {
            this.opportunity_added = 1;
            this.common.presentToast(
              "Opportunity created successfully.",
              "success"
            );
          } else {
            this.opportunity_added = 0;
            this.common.presentToast(
              "Opportunity removed successfully.",
              "success"
            );
          }
        } else if (res.status == 0) {
          this.common.presentToast(res.message, "danger");
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger");
        }
      },
      (err) => {}
    );
  }
}
