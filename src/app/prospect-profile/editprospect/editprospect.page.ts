import { Component, OnInit } from "@angular/core";
import { CommonService } from "../../common/common.service";
import { ApiService } from "../../services/api/api.service";
import { Router, ActivatedRoute } from "@angular/router";
import { config } from "../../config";
@Component({
  selector: "app-editprospect",
  templateUrl: "./editprospect.page.html",
  styleUrls: ["./editprospect.page.scss"],
})
export class EditprospectPage implements OnInit {
  prospect_id: any;
  prospect_email: any;
  post_url: any;
  errors: any = ["", null, undefined];
  logged_in_user_id: any;
  previous_url: any;
  prospect_info: any;
  prospectNotes: any;
  email: string;
  first_name: string = "";
  last_name: string = "";
  company: string = "";
  industry: string = "";
  website: string = "";
  linkedin_url: string = "";
  title: string = "";
  phone: string = "";
  address: string = "";
  city: string = "";
  state: string = "";
  office_no: string = "";
  country: string = "";
  notes: string = "";
  public reply: any ='';
  constructor(
    public activatedRoute: ActivatedRoute,
    public api: ApiService,
    private common: CommonService,
    private router: Router
  ) {
    if (activatedRoute.snapshot.parent.routeConfig.path === "editprospect") {
      this.prospect_id = activatedRoute.snapshot.paramMap.get("id");
      this.post_url = "edit-prospect";
    } else if (
      activatedRoute.snapshot.parent.routeConfig.path === "editprospect-using"
    ) {
      this.prospect_email = activatedRoute.snapshot.paramMap.get("email");
      this.post_url = "edit-prospect-using";
    }else if (
      activatedRoute.snapshot.parent.routeConfig.path ===
      'replyeditprospect'
    ) {
      this.prospect_id = activatedRoute.snapshot.paramMap.get('id');
      this.post_url = 'reply-edit-prospect';
      this.reply = 'reply-';
    }
  }
  gotoBack() {
    this.api.navCtrl.back();
  }
  ngOnInit() {}
  ionViewDidEnter() {
    this.logged_in_user_id = this.api.decryptData(
      localStorage.getItem("user_token"),
      config.ENC_SALT
    );
    const frmData = new FormData();
    frmData.append("id", this.logged_in_user_id);
    if (!this.isEmpty(this.prospect_id)) {
      frmData.append("prospect_id", this.prospect_id);
    } else if (!this.isEmpty(this.prospect_email)) {
      frmData.append("prospect_email", this.prospect_email);
    }
    frmData.append("prospect_id", this.prospect_id);
    this.common.presentLoading();
    this.api.post(this.post_url, frmData, "").subscribe(
      (result) => {
        this.common.stopLoading();
        var res;
        res = result;
        console.log(res);
        if (res.status == 1) {
          this.prospect_info = res.prospect_info;
          this.prospectNotes = res.prospectNotes;
          this.first_name = this.prospect_info.first_name;
          this.email = this.prospect_info.prospect_email;
          this.last_name = this.prospect_info.last_name;
          this.company = this.prospect_info.company;
          this.industry = this.prospect_info.industry;
          this.website = this.prospect_info.website;
          this.linkedin_url = this.prospect_info.linkedin_url;
          this.title = this.prospect_info.title;
          this.phone = this.prospect_info.phone;
          this.address = this.prospect_info.address;
          this.city = this.prospect_info.city;
          this.state = this.prospect_info.state;
          this.country = this.prospect_info.country;
          this.office_no = this.prospect_info.office_no;
          if (this.errors.indexOf(this.prospectNotes) == -1) {
            this.notes = this.prospectNotes.notes;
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
  isEmpty(val) {
    if (typeof val !== "undefined" && val) {
      return false;
    } else {
      return true;
    }
  }
  updateProspects() {
    const frmData = new FormData();
    frmData.append("id", this.logged_in_user_id);
    frmData.append("prospect_id", this.prospect_id);
    frmData.append("prospect_email", this.email);
    frmData.append("first_name", this.first_name);
    frmData.append("last_name", this.last_name);
    frmData.append("company", this.company);
    frmData.append("industry", this.industry);
    frmData.append("website", this.website);
    frmData.append("linkedin_url", this.linkedin_url);
    frmData.append("title", this.title);
    frmData.append("phone", this.phone);
    frmData.append("address", this.address);
    frmData.append("city", this.city);
    frmData.append("state", this.state);
    frmData.append("country", this.country);
    frmData.append("office_no", this.office_no);
    if (this.isEmpty(this.notes)) {
      frmData.append("notes", "");
    } else {
      frmData.append("notes", this.notes);
    }

    this.common.presentLoading();
    this.api.post(this.reply+"post_prospect_form", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading();
        console.log(
          "type office: ",
          typeof this.office_no,
          "&&",
          this.office_no
        );
        var res;
        res = result;
        console.log(res);
        if (res.status == 1) {
          this.common.presentToast("Prospect Updated Successfully.", "success");
          // this.api.navCtrl.navigateRoot(
          //   "/prospect-profile/" + this.prospect_id
          // );
          this.gotoBack();
        } else if (res.status == 0) {
          this.common.presentToast(res.msg, "danger");
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger");
        }
      },
      (err) => {}
    );
  }
}
