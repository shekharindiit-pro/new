import { Component, OnInit, ViewChild } from "@angular/core"
import { CommonService } from "../common/common.service"
import { ApiService } from "../services/api/api.service"
import { config } from "../config"
import { GlobalFooService } from "../services/globalFooService.service"
import { IonSlides } from "@ionic/angular"
import { CallNumber } from "@ionic-native/call-number/ngx"
import { Router } from "@angular/router"
import { FCM } from "cordova-plugin-fcm-with-dependecy-updated/ionic/ngx"
import { AppVersion } from "@awesome-cordova-plugins/app-version/ngx"
import { Device } from '@ionic-native/device/ngx';
import { Platform } from "@ionic/angular"
import * as moment from "moment"
import { AndroidPermissions } from '@ionic-native/android-permissions/ngx';
import { IonicSelectableComponent } from "ionic-selectable"

import {
  CalendarState,
  DateRangeCalendarPage,
  FilterBtnConstants
} from "./../date-range-calendar/date-range-calendar.page"
import { UIService } from "../services/ui.service"
import { LoggerService } from "../services/logger.service"
import { ModalController } from "@ionic/angular"

class Port {
  public id: number
  public name: string
}
class Status {
  public id: number
  public name: string
}
class TeamMember {
  public id: number
  public name: string
}
class SentFrom {
  public id: number
  public name: string
}

@Component({
  selector: "app-home",
  templateUrl: "./home.page.html",
  styleUrls: ["./home.page.scss"]
})
export class HomePage implements OnInit {
  ports: Port[]
  statuses: Status[]
  TeamMembers: TeamMember[]
  SentFroms: SentFrom[]
  port: any
  status:Status
  teammember:any
  sentfrom:any
  @ViewChild("statusComponent") statusComponent: IonicSelectableComponent
  @ViewChild("teammemberComponent") teammemberComponent: IonicSelectableComponent
  @ViewChild("sentfromComponent") sentfromComponent: IonicSelectableComponent
  @ViewChild("portComponent") portComponent: IonicSelectableComponent
  @ViewChild(IonSlides) slides: IonSlides
  addopp: boolean = false;
  hideMe = false;
  logged_in_user_id: any;
  logged_in_user_data: any;
  totalprosp = 0;
  prospectreach = 0;
  prospectlead = 0;
  showdashboard_notification = 1;
  instruction_notification = 0;
  activitiescompleted = 0;
  images_url = config.IMAGES_URL;
  main_web_url = config.MAIN_LINK;
  errors: any = ["", null, undefined];
  errors_arr: any = ["", null, undefined, []];
  total = 0;
  notes:any;
  note_date:any;
  teams='all';
  productivity="total"
  productivity_total:any;
  productivity_calls:any;
  productivity_others:any;
  productivity_replies:any;
  productivity_data:any;
  expireContent:any;
  show_expire=0;
  show_notes = 0;
  show_teams = 0;
  show_team_members = 0;
  show_sent_from = 0;
  display_livefeed_load_more=1;
  display_prospects_load_more=1;
  display_productivity_load_more=1;
  app_not_available = 0;
  current_version: any;
  new_version: any;
  apk_url: any;
  loaded: any;
  sorting: any;
  rules_list: any;
  prospects: any;
  liveFeed:any;
  next_liveFeed:any;
  next_prospects: any;
  title: any;
  description: any;
  points = "5";
  url_regex: any;
  url: any;
  days = "0";
  number_regex: any;
  is_submit: boolean = false;
  call_number: any = "";
  ShowFilter = false;
  ShowFilter2 = false;
  campaigns: any;
  statusess: any;
  TeamMemberss: any;
  SentFromss: any;
  startdate: any;
  enddate: any;
  mindate: any;
  mindatestart: any;
  maxdate: any;
  keyword: any;
  live_feed_drpdn="all";
  first_name: any;
  last_name: any;
  prospect_email: any;
  searchtitle: any;
  company: any;
  phone: any;
  Teams:any;
  state: any;
  city: any;
  default_team_members: any;
  default_sent_from: any;
  default_campaigns: any;
  industry: any;
  isDisabled: boolean = true;
  showReset = false;
  homeTab: any = "prospects";
  private calendarData: CalendarState = {
    dateFrom: null,
    dateTo: null,
    scrollPosition: 0,
    selectedButtonName: FilterBtnConstants.empthyString
  };
  dateFrom = moment().clone().subtract(29, "days");
  dateTo = moment();

  private min_score: any = 0;
  private max_score: any = 0;
  public score_values: any = {};

  public isDateRangeSelected: boolean = false;

  public isActive: boolean = true;
  public showBothIntegrations: any = 0;
  public reply: any ='';

  constructor(
    private platform: Platform,
    private appVersion: AppVersion,
    private androidPermissions: AndroidPermissions,
    private globalFooService: GlobalFooService,
    public api: ApiService,
    private callNumber: CallNumber,
    private common: CommonService,
    private router: Router,
    private device: Device,
    private fcm: FCM,
    private uiService: UIService,
    private loggerService: LoggerService,
    private modalController: ModalController
  ) {
    this.sorting = "mostrecent"
    localStorage.setItem("sorting_home", this.sorting)
    this.globalFooService.getObservable().subscribe((data) => {
      if (this.errors.indexOf(data.foo) == -1) {
        this.logged_in_user_data = data.foo.data
      }
    })
    this.url_regex = new RegExp(
      "^(https?:\\/\\/)?" + // protocol
        "((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|" + // domain name
        "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
        "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
        "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
        "(\\#[-a-z\\d_]*)?$",
      "i"
    )
    this.number_regex = /^\d+$/
  }
  portChange(event: { component: IonicSelectableComponent; value: any }) {
    this.campaigns = event.value.map((item) => item.campaign_id)
    console.log(this.campaigns)
  }
  statusChange(event: { component: IonicSelectableComponent; value: any }) {
    this.statusess = event.value.map((item) => item.value)
    console.log(this.statusess);
  }
  TeamMembersChange(event: { component: IonicSelectableComponent; value: any }) {
    this.TeamMemberss = event.value.map((item) => item.receive_id)
    console.log(this.TeamMemberss);
    const frmData = new FormData()
    frmData.append("team_memebers", this.TeamMemberss);
    frmData.append("id", this.logged_in_user_id);
    frmData.append("platform", this.reply);
    this.common.presentLoading();
    if(this.TeamMemberss.length>0){
      this.api.post("get-campaigns-members", frmData, "").subscribe(
        (result) => {
          this.common.stopLoading()
          this.showReset = true
          var res
          res = result
          if (res.status == 1) {
            this.SentFroms = res.different_from_emails; 
            this.ports = res.allCampaigns;
            this.sentfrom = [];
            this.port = [];               
            if (this.SentFroms.length>0) {
              this.show_sent_from = 1;
            }else{
              this.SentFromss =  [];
              this.show_sent_from = 0;
            }      
          } else {
            this.common.presentToast("Whoops something went wrong.", "danger")
          }
        },
        (err) => {}
      )
    }else{
      this.SentFroms = this.default_sent_from; 
      this.ports = this.default_campaigns;
      this.sentfrom = []; 
      this.port = []; 
      var dis = this;
      setTimeout(
        function() {
          dis.common.stopLoading();
        }, 1000);
    }
    
  }
  SentFromsChange(event: { component: IonicSelectableComponent; value: any }) {
    console.log(this.TeamMemberss);
    this.SentFromss = event.value.map((item) => item.value);
    const frmData = new FormData()
    if (this.errors.indexOf(this.TeamMemberss) == -1)
      frmData.append("team_memebers", this.TeamMemberss);
      frmData.append("sent_from_members", this.SentFromss);
      frmData.append("id", this.logged_in_user_id);
      frmData.append("platform", this.reply);
      this.common.presentLoading();
        this.api.post("get-campaigns-members-sentfrom", frmData, "").subscribe(
          (result) => {
            this.common.stopLoading()
            this.showReset = true
            var res
            res = result
            if (res.status == 1) {           
              this.ports = res.allCampaigns;
              this.port = [];                    
            } else {
              this.common.presentToast("Whoops something went wrong.", "danger")
            }
          },
          (err) => {}
        )
    
    
  }
  teamChange($event: any) {

    const frmData = new FormData()
    frmData.append("domain", this.teams);
    frmData.append("id", this.logged_in_user_id);
    frmData.append("platform", this.reply);
    this.common.presentLoading();
    if(this.teams == 'all'){      
      this.TeamMembers = this.default_team_members;
      this.TeamMemberss = []; 
      this.SentFroms = this.default_sent_from; 
      this.ports = this.default_campaigns;
      this.sentfrom = []; 
      this.port = []; 
      this.teammember = [];
      var dis = this;
      setTimeout(
        function() {
          dis.common.stopLoading();
        }, 1000);
      
    }else{
      this.api.post("get-team-members", frmData, "").subscribe(
        (result) => {
          this.common.stopLoading()
          this.showReset = true
          var res
          res = result
          if (res.status == 1) {
            this.TeamMembers = res.content; 
            this.TeamMemberss = res.contents; 
            this.teammember = this.TeamMembers;   
            this.SentFroms = res.different_from_emails; 
            this.ports = res.campaign_content;
            this.sentfrom = [];
            this.port = [];               
            if (this.SentFroms.length>0) {
              this.show_sent_from = 1;
            }else{
              this.show_sent_from = 0;
            }      
            if (this.TeamMembers.length>0) {
              this.show_team_members = 1;
            }else{
              this.show_team_members = 0;
            }
          } else {
            this.common.presentToast("Whoops something went wrong.", "danger")
          }
        },
        (err) => {}
      )
    }

    
  }
  openDialer() {
    this.call_number = ""
    this.hideMe = !this.hideMe
  }
  onVideoPaused(event) {
    console.log("Video paused at time:", event.target.currentTime)
    // Run your desired function here
  }
  onVideoPlay(event) {
    event.target.currentTime = 60
    console.log("Video played at time:", event.target.currentTime)
    // Run your desired function here
  }
  FilterToggle() {
    this.ShowFilter = !this.ShowFilter
  }
  FilterToggle2() {
    this.ShowFilter2 = !this.ShowFilter2
  }
  callNewNumber() {
    if (this.call_number) {
      this.callNumber
        .callNumber(this.call_number, true)
        .then((res) => console.log("Launched dialer!", res))
        .catch((err) => console.log("Error launching dialer", err))
    } else {
      this.common.presentToast("Please selct any number before call.", "danger")
    }
  }
  openNotes(notes,note_date) {
    this.notes=notes;
    this.note_date=note_date;
    this.show_notes = 1;
    this.expireContent="";
    this.show_expire = 0;
  }
  openExpire(content) {
    this.expireContent=content;
    this.show_expire = 1;
    this.notes="";
    this.note_date="";
    this.show_notes = 0;
  }
  hideExpire() {
    this.expireContent="";
    this.show_expire = 0;
  }
  hideNotes(){
    this.notes="";
    this.note_date="";
    this.show_notes = 0;
  }
  goTo(url) {
    this.addopp = !this.addopp
    window.location.href = url
  }

  customActionSheetOptions: any = {
    header: "Choose Campaign"
  }
  addoppClick() {
    this.addopp = !this.addopp
  }
  search() {
    console.log("score_values", this.max_score, this.min_score)
    const frmData = new FormData()
    var iserror = 0;
    frmData.append("id", this.logged_in_user_id)
    frmData.append("sorting", localStorage.getItem("sorting_home"))
    frmData.append("min_score", this.min_score)
    frmData.append("max_score", this.max_score)
    if (this.errors.indexOf(this.first_name) == -1)
      frmData.append("first_name", this.first_name)
    if (this.errors.indexOf(this.last_name) == -1)
      frmData.append("last_name", this.last_name)
    if (this.errors.indexOf(this.prospect_email) == -1)
      frmData.append("prospect_email", this.prospect_email)
    if (this.errors.indexOf(this.searchtitle) == -1)
      frmData.append("title", this.searchtitle)
    if (this.errors.indexOf(this.company) == -1)
      frmData.append("company", this.company)
    if (this.errors.indexOf(this.keyword) == -1)
      frmData.append("keyword", this.keyword)
    if (this.errors.indexOf(this.phone) == -1)
      frmData.append("phone", this.phone)
    if (this.errors.indexOf(this.state) == -1)
      frmData.append("state", this.state)
    if (this.errors.indexOf(this.city) == -1)
      frmData.append("city", this.city)
    if (this.errors.indexOf(this.industry) == -1)
      frmData.append("industry", this.industry)
    if (this.errors_arr.indexOf(this.campaigns) == -1) {
      if (this.campaigns.length > 0) {
        frmData.append("campaigns", this.campaigns)
      }
    }
    if (this.errors_arr.indexOf(this.statusess) == -1)
      frmData.append("status", this.statusess)
    if (this.errors_arr.indexOf(this.TeamMemberss) == -1) {
          if (this.TeamMemberss.length > 0) {
            frmData.append("team_members", this.TeamMemberss)
          }
        }
    if (this.errors_arr.indexOf(this.SentFromss) == -1) {
      if (this.SentFromss.length > 0) {
        frmData.append("email_from", this.SentFromss)
      }
    }
    if (this.errors_arr.indexOf(this.teams) == -1 && this.teams != 'all'){
      frmData.append("domain_team", this.teams)
      if(this.errors_arr.indexOf(this.TeamMemberss) >= 0){
        iserror = 1;
      }
      if(this.errors_arr.indexOf(this.TeamMemberss) == -1 && this.TeamMemberss.length <= 0) {
        iserror = 1;
      }
    }
    var dis = this;
    setTimeout(
        function() {
          if(iserror == 0){
            dis.common.presentLoading()
              if (
              dis.errors.indexOf(dis.startdate) == -1 &&
              dis.errors.indexOf(dis.enddate) == -1
            ) {
              let specificDate = new Date(dis.startdate)
              let dateInISOFormat = specificDate.toISOString().slice(0, 10)
              let specificDate1 = new Date(dis.enddate)
              let dateInISOFormat1 = specificDate1.toISOString().slice(0, 10)
              frmData.append("date_range", dateInISOFormat + " to " + dateInISOFormat1)
            }
            frmData.append("is_search_submit", "1")
            frmData.append("prospect_sortby", "rule_id")
            frmData.append("prospect_sortby_val", "DESC")
            dis.api.post(dis.reply+"sorted_activities_peoplelinx", frmData, "").subscribe(
              (result) => {
                dis.common.stopLoading()
                dis.showReset = true
                var res
                res = result
                if (res.status == 1) {
                  dis.prospects = res.prospects
                  dis.next_prospects = res.next_prospects;
                  if (dis.next_prospects == dis.prospects.length) {
                    dis.display_prospects_load_more = 0;
                  }else{
                    dis.display_prospects_load_more = 1;
                  }
                } else {
                  dis.common.presentToast("Whoops something went wrong.", "danger")
                }
              },
              (err) => {}
            )
          }else{
            dis.common.presentToast("Please select team member's", "danger")
          }
        }, 500);
    
  }
  updateNumber(number) {
    if (number != -1) {
      this.call_number = this.call_number + number
    } else {
      this.call_number = this.call_number.slice(0, -1)
    }
  }

  
  actiontoplaystore() {
    window.location.href = this.apk_url
    navigator["app"].exitApp()
  }
  logout() {
    const frmData = new FormData()
    frmData.append("id", this.logged_in_user_id)
    this.common.presentLoading()
    this.api.post("logout", frmData, "").subscribe(
      (result) => {
        var res
        this.common.stopLoading()
        res = result
        if (res.status == 1) {
          localStorage.setItem("is_logged_in", "false")
          localStorage.removeItem("userid")
          this.common.presentToast("Logout successfully.", "success")
          this.api.navCtrl.navigateRoot("/login")
        } else {
          this.common.presentToast(
            "Whoops looks like something went wrong.",
            "danger"
          )
        }
      },
      (err) => {}
    )
  }
  selectPlatform(platform){

    if(platform == 1){
      this.isActive = true;
      this.reply = '';
    }else{
      this.isActive = false;
      this.reply = 'reply-';
    }
    this.showReset = false;
    if (this.errors_arr.indexOf(this.campaigns) == -1) {
      if (this.campaigns.length > 0) {
        this.portComponent.clear()
      }
      this.campaigns = []
    }
    if (this.errors_arr.indexOf(this.statusess) == -1) {
      if (this.statusess.length > 0) {
        this.statusComponent.clear()
      }
      this.statusess = []
    }
    if (this.errors_arr.indexOf(this.SentFromss) == -1) {
      if (this.SentFromss.length > 0) {
        this.sentfromComponent.clear()
      }
      this.SentFromss = []
    }
    if (this.errors_arr.indexOf(this.TeamMemberss) == -1) {
      if (this.TeamMemberss.length > 0) {
        this.teammemberComponent.clear()
      }
      this.TeamMemberss = []
    }
    //this.teams = 'all';
    const frmData = new FormData()
    frmData.append("id", this.logged_in_user_id)
    this.common.presentLoading()
     frmData.append("sortby", localStorage.getItem("sorting_home"))
      this.api.post(this.reply+"dashboard-peoplelinx", frmData, "").subscribe(
      (result) => {
        var res
        res = result
        this.common.stopLoading()
        // console.log(res);
        if (res.status == 1) {
          this.liveFeed = res.live_feed;
          this.next_liveFeed = res.live_feed_total;
          this.next_prospects = res.next_prospects;
          this.prospects = res.prospects;
          this.ports = res.allCampaigns;
          this.statuses = res.statusDropdown;
         // this.TeamMembers = res.statusDropdown;
          this.SentFroms = res.different_from_emails;
          this.mindate = res.min_start_date;
          this.mindatestart = res.min_start_date;
          this.maxdate = res.max_start_date;
          this.productivity_data=res.productivity;
          this.productivity_total=res.productivity_total;
          this.productivity_calls=res.productivity_total_calls;
          this.productivity_others=res.productivity_total_other;
          this.productivity_replies=res.productivity_total_replied;
          if (this.productivity_total == this.productivity_data.length) {
            this.display_productivity_load_more = 0;
          }
          if (this.next_liveFeed == this.liveFeed.length) {
            this.display_livefeed_load_more = 0;
          }
          if (this.next_prospects == this.prospects.length) {
            this.display_prospects_load_more = 0;
          }else{
            this.display_prospects_load_more = 1;
          }
          this.TeamMembers = this.default_team_members;
          this.TeamMemberss = []; 
          //this.SentFroms = this.default_sent_from; 
          this.sentfrom = []; 
          this.teammember = [];
          this.teams = 'all';
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger")
        }
      },
      (err) => {}
      )
  }
  ngOnInit() {
    this.logged_in_user_id = this.api.decryptData(
      localStorage.getItem("user_token"),
      config.ENC_SALT
    )
    const frmData = new FormData()
    frmData.append("id", this.logged_in_user_id)
    this.common.presentLoading()
    this.api.post("get_user_details", frmData, "").subscribe(
      (result) => {
        // this.common.stopLoading();
        var res
        res = result
        if (res.status == 1) {
          this.logged_in_user_data = res.data
          this.showdashboard_notification = res.data.dashboard_noti
          this.instruction_notification = res.data.email_instruction_sent
          if (this.errors.indexOf(res.data.woodpeckapikey) == -1 && this.errors.indexOf(res.data.reply_api_key) == -1){
            this.showBothIntegrations = 1;
            this.isActive = true;
          }else if(this.errors.indexOf(res.data.reply_api_key) == -1){
            this.isActive = false;
            this.reply = 'reply-';
          }
          frmData.append("sortby", localStorage.getItem("sorting_home"))
          this.api.post(this.reply+"dashboard-peoplelinx", frmData, "").subscribe(
            (result) => {
              var res
              res = result
              this.common.stopLoading()
              // console.log(res);
              if (res.status == 1) {
                this.liveFeed = res.live_feed;
                this.next_liveFeed = res.live_feed_total;
                this.next_prospects = res.next_prospects;
                this.prospects = res.prospects;
                this.Teams = res.domains_arr;
                this.ports = res.allCampaigns;
                this.statuses = res.statusDropdown;
                this.TeamMembers = res.user_invites;
                this.SentFroms = res.different_from_emails;
                this.mindate = res.min_start_date;
                this.mindatestart = res.min_start_date;
                this.maxdate = res.max_start_date;
                this.productivity_data=res.productivity;
                this.productivity_total=res.productivity_total;
                this.productivity_calls=res.productivity_total_calls;
                this.productivity_others=res.productivity_total_other;
                this.productivity_replies=res.productivity_total_replied;
                this.default_team_members=this.TeamMembers;
                this.default_sent_from = this.SentFroms;
                this.default_campaigns =  this.ports;
                if (this.productivity_total == this.productivity_data.length) {
                  this.display_productivity_load_more = 0;
                }
                if (this.Teams.length>0) {
                  this.show_teams = 1;
                }
                if (this.TeamMembers.length>0) {
                  this.show_team_members = 1;
                }
                if (this.SentFroms.length>0) {
                  this.show_sent_from = 1;
                }
                if (this.next_liveFeed == this.liveFeed.length) {
                  this.display_livefeed_load_more = 0;
                }
                if (this.next_prospects == this.prospects.length) {
                  this.display_prospects_load_more = 0;
                }else{
                  this.display_prospects_load_more = 1;
                }
              } else {
                this.common.presentToast("Whoops something went wrong.", "danger")
              }
            },
            (err) => {}
          )
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger")
        }
      },
      (err) => {}
    )
    // frmData.append('sorting', this.sorting);
    
  }
  onDateChangeStartdate(event) {
    this.enddate = ""
    this.isDisabled = false
    this.mindatestart = this.startdate
  }
  async askForNotificationPermission() {
   return new Promise((resolve)=> {
     const phoneVersion = parseInt(this.device.version);
     console.log(this.device);
     console.log('phone version');
     console.log(phoneVersion);

     if (phoneVersion >= 13) {
       this.androidPermissions.checkPermission(this.androidPermissions.PERMISSION.POST_NOTIFICATIONS).then(
           result => {
  
             if (result.hasPermission) {
               resolve(true);
             } else {
               // Request the permission
               
              this.androidPermissions.requestPermission('android.permission.POST_NOTIFICATIONS').then(permission => {
                 if(permission.hasPermission) {
                  console.log('permission mil gi');
                 }
                 else{
                  console.log('permission nahi mili');
                 }
                 resolve(true);
               });
             }
           },
           err => {
             console.error(err);
             resolve(true);
           }
       );
     }
   });
 }
  ionViewDidEnter() {
  this.askForNotificationPermission();
   // this.current_version = "0.0.10"
    this.appVersion.getVersionNumber().then((data) => {
      this.current_version = data
    })
    console.log(this.current_version)
    const frmData = new FormData()
    frmData.append("id", this.logged_in_user_id)
    this.api.post("get_app_version_peoplelinx", frmData, "").subscribe(
      (result) => {
        var res
        res = result
        if (res.status == 1) {
          if(res.check_version == 1){
            if (this.platform.is("android")) {
              this.apk_url =
                "https://play.google.com/store/apps/details?id=com.peoplelinx.app&hl=en&gl=US"
              this.new_version = res.android
              if (this.current_version != this.new_version) {
                this.app_not_available = 1
              }
              console.log("android")
            } else if (this.platform.is("ios")) {
              this.apk_url = res.apk_url
              this.new_version = res.ios
              if (this.current_version != this.new_version) {
                this.app_not_available = 1
              }
              console.log("ios")
            } else {
              console.log("The platform is not supported")
            }
          }
          
        }
      },
      (err) => {}
    )

    if (this.app_not_available == 0) {
      this.fcm.requestPushPermission()
  .then(result => {
    console.log('Permission result:', result);
    if (result) {
      console.log('Permission granted');
    } else {
      console.error('Permission denied');
    }
  })
  .catch(error => console.error('Error granting permission', error));
      this.fcm.onNotification().subscribe((data) => {
        if (data.wasTapped) {
          if (this.errors.indexOf(data.pid) == -1) {
            this.common.stopLoading()
            this.router.navigateByUrl("/prospect-profile/" + data.pid)
          }
          console.log("Received in background")
        } else {
          if (this.errors.indexOf(data.pid) == -1) {
            this.common.stopLoading()
            this.router.navigateByUrl("/prospect-profile/" + data.pid)
          }
          console.log("Received in foreground")
        }
      })
    }
  }

  completeActivity(rule_id, index, woodpecktbleid) {
    const frmData = new FormData()
    frmData.append("user_id", this.logged_in_user_id)
    frmData.append("id", rule_id)
    frmData.append("woodpeck_id", woodpecktbleid)
    this.common.presentLoading()
    this.api.post("mark_complete", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading()
        var res
        res = result
        if (res.status == 1) {
          this.totalprosp = res.totalprosp
          this.prospectreach = res.prospectreach
          this.prospectlead = res.prospectlead
          this.common.presentToast(
            "Activity has been marked completed successfully!",
            "success"
          )
          this.prospects.splice(index, 1)
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger")
        }
      },
      (err) => {}
    )
  }
  test() {}
  action(val) {
    this.router.navigate([val])
  }
  completedActivitiesNew() {
    localStorage.setItem("data", "completed_activities")
    localStorage.setItem("title", "Marked Completed")
    if(this.errors.indexOf(this.reply) == -1){
      this.api.navCtrl.navigateRoot(this.reply+"opportunities")
    }else{
      this.api.navCtrl.navigateRoot("/opportunities")
    }
    
  }
  changeLiveFeed(event){
        this.common.presentLoading()
        var dis = this;
        const frmData = new FormData()
        frmData.append("id", this.logged_in_user_id)
        frmData.append("sorting", this.live_feed_drpdn)
        this.api.post(this.reply+"sorted-live-feed", frmData, "").subscribe(
          (result) => {
            this.common.stopLoading()
            var res
            res = result;
            if (res.status == 1) {
              //if (res.live_feed.length > 0) {
                this.liveFeed = res.live_feed;
                this.next_liveFeed = res.live_feed_total;
                if (this.next_liveFeed == this.liveFeed.length) {
                  this.display_livefeed_load_more = 0;
                }else{
                  this.display_livefeed_load_more = 1;
                }
             // }
              
            } else {
              this.common.presentToast("Whoops something went wrong.", "danger")
            }
          },
          (err) => {}
        );   
  }
  loadLiveFeedData(){
 
    if (this.next_liveFeed > this.liveFeed.length) {
        this.common.presentLoading()
        const frmData = new FormData()
        frmData.append("id", this.logged_in_user_id)
        frmData.append("offset", this.liveFeed.length)
        frmData.append("sorting", this.live_feed_drpdn)
        this.api.post(this.reply+"loadmorelivefeed", frmData, "").subscribe(
          (result) => {
            this.common.stopLoading()
            var res
            res = result
            if (res.status == 1) {
              if (res.live_feed.length > 0) {
                this.liveFeed = this.liveFeed.concat(res.live_feed);  
                this.next_liveFeed = res.live_feed_total;
                if (this.next_liveFeed == this.liveFeed.length) {
                  this.display_livefeed_load_more = 0;
                }
              }
            } else {
              this.common.presentToast("Whoops something went wrong.", "danger")
            }
          },
          (err) => {}
        )
    } else {
      this.display_livefeed_load_more = 0;
    }
  }
  loadData() {
    if (this.next_prospects > this.prospects.length) {       
        this.common.presentLoading()
        const frmData = new FormData()
        frmData.append("id", this.logged_in_user_id)
        frmData.append("skip", this.prospects.length)
        frmData.append("sorting", localStorage.getItem("sorting_home"))
        frmData.append("min_score", this.min_score)
        frmData.append("max_score", this.max_score)
        if (this.showReset == true) {
          frmData.append("is_search_submit", "1")
          frmData.append("prospect_sortby", "rule_id")
          frmData.append("prospect_sortby_val", "DESC")
        }
        if (this.errors.indexOf(this.first_name) == -1)
          frmData.append("first_name", this.first_name)
        if (this.errors.indexOf(this.last_name) == -1)
          frmData.append("last_name", this.last_name)
        if (this.errors.indexOf(this.prospect_email) == -1)
          frmData.append("prospect_email", this.prospect_email)
        if (this.errors.indexOf(this.searchtitle) == -1)
          frmData.append("title", this.searchtitle)
        if (this.errors.indexOf(this.company) == -1)
          frmData.append("company", this.company)
        if (this.errors.indexOf(this.keyword) == -1)
          frmData.append("keyword", this.keyword)
        if (this.errors.indexOf(this.phone) == -1)
          frmData.append("phone", this.phone)
        if (this.errors.indexOf(this.state) == -1)
          frmData.append("state", this.state)
        if (this.errors.indexOf(this.city) == -1)
          frmData.append("city", this.city)
        if (this.errors.indexOf(this.industry) == -1)
          frmData.append("industry", this.industry)
        if (this.errors_arr.indexOf(this.campaigns) == -1) {
          if (this.campaigns.length > 0) {
            frmData.append("campaigns", this.campaigns)
          }
        }
        if (this.errors_arr.indexOf(this.statusess) == -1) {
          if (this.statusess.length > 0) {
            frmData.append("status", this.statusess)
          }
        }
        if (this.errors_arr.indexOf(this.teams) == -1 && this.teams != 'all'){
          frmData.append("domain_team", this.teams)
        }

        if (this.errors_arr.indexOf(this.TeamMemberss) == -1) {
          if (this.TeamMemberss.length > 0) {
            frmData.append("team_members", this.TeamMemberss)
          }
        }
        if (this.errors_arr.indexOf(this.SentFromss) == -1) {
          if (this.SentFromss.length > 0) {
            frmData.append("email_from", this.SentFromss)
          }
        }
        if (
          this.errors.indexOf(this.startdate) == -1 &&
          this.errors.indexOf(this.enddate) == -1
        ) {
          let specificDate = new Date(this.startdate)
          let dateInISOFormat = specificDate.toISOString().slice(0, 10)
          let specificDate1 = new Date(this.enddate)
          let dateInISOFormat1 = specificDate1.toISOString().slice(0, 10)
          frmData.append(
            "date_range",
            dateInISOFormat + " to " + dateInISOFormat1
          )
        }
        this.api.post(this.reply+"loadmoreprospects", frmData, "").subscribe(
          (result) => {
            this.common.stopLoading()
            var res
            res = result
            if (res.status == 1) {
              if (res.prospects.length > 0) {
                this.prospects = this.prospects.concat(res.prospects)
                this.next_prospects = res.next_prospects
                if (this.next_prospects == this.prospects.length) {
                  this.display_prospects_load_more = 0;
                }else{
                  this.display_prospects_load_more = 1;
                }
              }
            } else {
              this.common.presentToast("Whoops something went wrong.", "danger")
            }
          },
          (err) => {}
        )
    } else {
      this.display_prospects_load_more = 0;
    }
  }

  doneSorting($event: any) {
    this.showReset = false
    this.ShowFilter = false
    this.ShowFilter2 = false
    this.isDateRangeSelected = false
    this.min_score = 0
    this.max_score = 0
    this.teams = 'all';
    if (this.errors.indexOf(this.first_name) == -1) this.first_name = ""
    if (this.errors.indexOf(this.last_name) == -1) this.last_name = ""
    if (this.errors.indexOf(this.prospect_email) == -1) this.prospect_email = ""
    if (this.errors.indexOf(this.searchtitle) == -1) this.searchtitle = ""
    if (this.errors.indexOf(this.company) == -1) this.company = ""
    if (this.errors.indexOf(this.keyword) == -1) this.keyword = ""
    if (this.errors.indexOf(this.phone) == -1) this.phone = ""
    if (this.errors.indexOf(this.state) == -1) this.state = ""
    if (this.errors.indexOf(this.city) == -1) this.city = ""
    if (this.errors.indexOf(this.industry) == -1) this.industry = ""
    this.TeamMembers = this.default_team_members;
    this.TeamMemberss = []; 
    this.SentFroms = this.default_sent_from; 
    this.ports = this.default_campaigns;
    this.sentfrom = []; 
    this.port = []; 
    this.teammember = [];

    if (this.errors_arr.indexOf(this.campaigns) == -1) {
      if (this.campaigns.length > 0) {
        this.portComponent.clear()
      }
      this.campaigns = []
    }
    if (this.errors_arr.indexOf(this.statusess) == -1) {
      if (this.statusess.length > 0) {
        this.statusComponent.clear()
      }
      this.statusess = []
    }
    if (this.errors_arr.indexOf(this.TeamMemberss) == -1) {
      if (this.TeamMemberss.length > 0) {
        this.teammemberComponent.clear()
      }
      this.TeamMemberss = []
    }
    if (this.errors_arr.indexOf(this.SentFromss) == -1) {
      if (this.SentFromss.length > 0) {
        this.sentfromComponent.clear()
      }
      this.SentFromss = []
    }
    if (this.errors.indexOf(this.startdate) == -1) {
      this.startdate = ""
    }
    if (this.errors.indexOf(this.enddate) == -1) {
      this.enddate = ""
    }

    localStorage.setItem("sorting_home", this.sorting)
    const frmData = new FormData()
    frmData.append("id", this.logged_in_user_id)
    this.common.presentLoading()
    frmData.append("sorting", localStorage.getItem("sorting_home"))
    this.api.post(this.reply+"sorted_activities_peoplelinx", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading()
        var res
        res = result
        if (res.status == 1) {
          this.prospects = res.prospects
          this.next_prospects = res.next_prospects;
          if (this.next_prospects == this.prospects.length) {
            this.display_prospects_load_more = 0;
          }else{
            this.display_prospects_load_more = 1;
          }
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger")
        }
      },
      (err) => {}
    )
  }
  searchProductivity(type) {
    this.productivity = type;
    const frmData = new FormData();
    frmData.append("id", this.logged_in_user_id);
    frmData.append("sorting",this.productivity);
    this.common.presentLoading();
    this.api.post(this.reply+"sorted_live_productivity", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading()
        var res
        res = result
        if (res.status == 1) {
          this.productivity_data=res.productivity;
          if (res.productivity_total == this.productivity_data.length) {
            this.display_productivity_load_more = 0;
          }else{
            this.display_productivity_load_more = 1;
          }
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger")
        }
      },
      (err) => {}
    )
  }
  loadProductiovityData() {
    const frmData = new FormData();
    frmData.append("id", this.logged_in_user_id);
    frmData.append("sorting",this.productivity);
    frmData.append("offset",this.productivity_data.length);
    this.common.presentLoading();
    this.api.post(this.reply+"load-more-productivity", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading()
        var res
        res = result
        if (res.status == 1) {
          this.productivity_data=this.productivity_data.concat(res.productivity);  ;
          if (res.productivity_total == this.productivity_data.length) {
            this.display_productivity_load_more = 0;
          }else{
            this.display_productivity_load_more = 1;
          }
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger")
        }
      },
      (err) => {}
    )
  }

  isEmpty(val) {
    if (typeof val !== "undefined" && val) {
      return false
    } else {
      return true
    }
  }

  callDialer(number, item) {
    this.common.presentLoading()
    const frmData = new FormData()
    frmData.append("id", this.logged_in_user_id)
    frmData.append("name", item.first_name + " " + item.last_name)
    frmData.append("email", item.prospect_email)
    frmData.append("title", item.title)
    frmData.append("company", item.company)
    frmData.append("number", number)
    frmData.append("prospect_id", item.prospect_id)
    this.api.post(this.reply+"save-call-history", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading()
        var res
        res = result
        if (res.status == 1) {
          this.callNumber
            .callNumber(number, true)
            .then((res) => console.log("Launched dialer!", res))
            .catch((err) => console.log("Error launching dialer", err))
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger")
        }
      },
      (err) => {}
    )
  }

  goToLinkedin(url) {
    window.location.href = url
  }
  goToLinkedinUrl(url) {
    window.location.href =
      "https://www.linkedin.com/search/results/all/?keywords=" +
      url.first_name +
      "%20" +
      url.last_name +
      "%20" +
      url.company +
      "&origin=GLOBAL_SEARCH_HEADER"
  }

  hide() {
    this.hideMe = !this.hideMe
  }
  close_notification() {
    const frmData = new FormData()
    frmData.append(
      "id",
      this.api.decryptData(localStorage.getItem("user_token"), config.ENC_SALT)
    )
    this.common.presentLoading()
    this.api.post("remove_noti_permanent", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading()
        var res
        res = result
        if (res.status == 1) {
          this.showdashboard_notification = 1
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger")
        }
      },
      (err) => {}
    )
  }
  sendEmailInstructions() {
    const frmData = new FormData()
    frmData.append(
      "id",
      this.api.decryptData(localStorage.getItem("user_token"), config.ENC_SALT)
    )
    this.common.presentLoading()
    this.api.post("send_email_instructions", frmData, "").subscribe(
      (result) => {
        this.common.stopLoading()
        var res
        res = result
        if (res.status == 1) {
          this.instruction_notification = 1
          this.common.presentToast(
            "Email with instructions sent Successfully.",
            "success"
          )
        } else {
          this.common.presentToast("Whoops something went wrong.", "danger")
        }
      },
      (err) => {}
    )
  }
  slideOptions = {
    slidesPerView: 1,
    coverflowEffect: {
      rotate: 50,
      stretch: 0,
      depth: 100,
      modifier: 1,
      slideShadows: false
    },
    on: {
      beforeInit() {
        const swiper = this

        swiper.classNames.push(
          `${swiper.params.containerModifierClass}coverflow`
        )
        swiper.classNames.push(`${swiper.params.containerModifierClass}3d`)

        swiper.params.watchSlidesProgress = true
        swiper.originalParams.watchSlidesProgress = true
      },
      setTranslate() {
        const swiper = this
        const {
          width: swiperWidth,
          height: swiperHeight,
          slides,
          $wrapperEl,
          slidesSizesGrid,
          $
        } = swiper
        const params = swiper.params.coverflowEffect
        const isHorizontal = swiper.isHorizontal()
        const transform$$1 = swiper.translate
        const center = isHorizontal
          ? -transform$$1 + swiperWidth / 2
          : -transform$$1 + swiperHeight / 2
        const rotate = isHorizontal ? params.rotate : -params.rotate
        const translate = params.depth
        // Each slide offset from center
        for (let i = 0, length = slides.length; i < length; i += 1) {
          const $slideEl = slides.eq(i)
          const slideSize = slidesSizesGrid[i]
          const slideOffset = $slideEl[0].swiperSlideOffset
          const offsetMultiplier =
            ((center - slideOffset - slideSize / 2) / slideSize) *
            params.modifier

          let rotateY = isHorizontal ? rotate * offsetMultiplier : 0
          let rotateX = isHorizontal ? 0 : rotate * offsetMultiplier
          // var rotateZ = 0
          let translateZ = -translate * Math.abs(offsetMultiplier)

          let translateY = isHorizontal ? 0 : params.stretch * offsetMultiplier
          let translateX = isHorizontal ? params.stretch * offsetMultiplier : 0

          // Fix for ultra small values
          if (Math.abs(translateX) < 0.001) translateX = 0
          if (Math.abs(translateY) < 0.001) translateY = 0
          if (Math.abs(translateZ) < 0.001) translateZ = 0
          if (Math.abs(rotateY) < 0.001) rotateY = 0
          if (Math.abs(rotateX) < 0.001) rotateX = 0

          const slideTransform = `translate3d(${translateX}px,${translateY}px,${translateZ}px)  rotateX(${rotateX}deg) rotateY(${rotateY}deg)`

          $slideEl.transform(slideTransform)
          $slideEl[0].style.zIndex = -Math.abs(Math.round(offsetMultiplier)) + 1
          if (params.slideShadows) {
            // Set shadows
            let $shadowBeforeEl = isHorizontal
              ? $slideEl.find(".swiper-slide-shadow-left")
              : $slideEl.find(".swiper-slide-shadow-top")
            let $shadowAfterEl = isHorizontal
              ? $slideEl.find(".swiper-slide-shadow-right")
              : $slideEl.find(".swiper-slide-shadow-bottom")
            if ($shadowBeforeEl.length === 0) {
              $shadowBeforeEl = swiper.$(
                `<div class="swiper-slide-shadow-${
                  isHorizontal ? "left" : "top"
                }"></div>`
              )
              $slideEl.append($shadowBeforeEl)
            }
            if ($shadowAfterEl.length === 0) {
              $shadowAfterEl = swiper.$(
                `<div class="swiper-slide-shadow-${
                  isHorizontal ? "right" : "bottom"
                }"></div>`
              )
              $slideEl.append($shadowAfterEl)
            }
            if ($shadowBeforeEl.length)
              $shadowBeforeEl[0].style.opacity =
                offsetMultiplier > 0 ? offsetMultiplier : 0
            if ($shadowAfterEl.length)
              $shadowAfterEl[0].style.opacity =
                -offsetMultiplier > 0 ? -offsetMultiplier : 0
          }
        }

        // Set correct perspective for IE10
        if (
          swiper.support.pointerEvents ||
          swiper.support.prefixedPointerEvents
        ) {
          const ws = $wrapperEl[0].style
          ws.perspectiveOrigin = `${center}px 50%`
        }
      },
      setTransition(duration) {
        const swiper = this
        swiper.slides
          .transition(duration)
          .find(
            ".swiper-slide-shadow-top, .swiper-slide-shadow-right, .swiper-slide-shadow-bottom, .swiper-slide-shadow-left"
          )
          .transition(duration)
      }
    }
  }

  public async openCalendar(): Promise<void> {
    try {
      const modal = await this.modalController.create({
        component: DateRangeCalendarPage,
        componentProps: {
          previousState: this.calendarData
        }
      })
      await modal.present().then(() => {})
      modal.onDidDismiss().then((data: any) => {
        if (!data.data) {
          return
        }
        this.calendarData = data.data["calendarData"]
        if (this.calendarData.dateFrom && this.calendarData.dateTo) {
          console.log("this.calendarData.dateFrom && this.calendarData.dateTo")
          this.isDateRangeSelected = true
          this.dateFrom = this.calendarData.dateFrom
          this.dateTo = this.calendarData.dateTo

          this.startdate = moment(this.calendarData.dateFrom).format(
            "YYYY-MM-DD"
          )
          this.enddate = moment(this.calendarData.dateTo).format("YYYY-MM-DD")
        }
      })
    } catch (err) {
      this.loggerService.error(`HomePage->openCalendar():err`, err)
    }
  }

  public async setScore($event: any): Promise<void> {
    try {
      this.min_score = $event.detail.value.lower
      this.max_score = $event.detail.value.upper
    } catch (err) {
      console.log("Score range error", err)
    }
  }
}
