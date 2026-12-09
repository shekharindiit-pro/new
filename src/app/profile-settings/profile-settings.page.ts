import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import {ApiService } from '../services/api/api.service';
import { config } from '../config';
import {CommonService} from '../common/common.service';
import { Camera, CameraOptions, PictureSourceType } from '@ionic-native/camera/ngx';
import { File, FileEntry } from '@ionic-native/file/ngx';
import { FilePath } from '@ionic-native/file-path/ngx';
import * as $ from 'jquery';
import { DomSanitizer } from '@angular/platform-browser';
import { ActionSheetController, Platform } from '@ionic/angular';
@Component({
  selector: 'app-profile-settings',
  templateUrl: './profile-settings.page.html',
  styleUrls: ['./profile-settings.page.scss'],
})
export class ProfileSettingsPage implements OnInit {
	public win: any = window;
	image_url:any;
	file_name:any;
	logged_in_user_id:any;
	logged_in_user_data:any;
	images_url=config.IMAGES_URL;
	main_web_url=config.MAIN_LINK;
	errors:any=['',null,undefined];
	is_license_uploaded:boolean=false;
	allowedMimes:any = ['image/png', 'image/jpg', 'image/jpeg'];
	license_image_url:any;
	image:'';
	first_name:any;
	last_name:any;
	email:any;
	imgBlob:any;
	is_image_selected:Boolean=false;
	profile_title:any;
	reg_exp:any;
	company:any;
	profile_description:any;
	is_submit:boolean=false;
	constructor(public sanitizer:DomSanitizer,private ref: ChangeDetectorRef,private camera: Camera,public actionSheetController: ActionSheetController, private platform: Platform, private file: File, private filePath: FilePath,public api:ApiService,private common: CommonService) { 
		this.reg_exp = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
	}
	ngOnInit() {
	}
	logout(){
		const frmData = new FormData();
	    frmData.append("id",  this.logged_in_user_id);    
	    this.common.presentLoading();  
	    this.api.post('logout', frmData,'').subscribe((result) => {
	          var res;
	          this.common.stopLoading();
	          res = result;
	          if(res.status==1){
	            localStorage.setItem('is_logged_in', 'false');
			    localStorage.removeItem("userid");
			    this.common.presentToast('Logout successfully.','success');
			    this.api.navCtrl.navigateRoot('/login');
	          } else{
	            this.common.presentToast('Whoops looks like something went wrong.','danger');
	          } 
	        },
	        err => {
	        });
	    
	  }
	  async selectImage() {
		    const actionSheet = await this.actionSheetController.create({
		      header: "Select Image source",
		      buttons: [{
		            text: 'Load from Library',
		            handler: () => {
		                this.takePicture(this.camera.PictureSourceType.PHOTOLIBRARY);
		            }
		        },
		        {
		            text: 'Use Camera',
		            handler: () => {
		                this.takePicture(this.camera.PictureSourceType.CAMERA);
		            }
		        },
		        {
		            text: 'Cancel',
		            role: 'cancel'
		        }
		      ]
	    });
	    await actionSheet.present();
	  }
	  takePicture(sourceType: PictureSourceType) {
	    var options: CameraOptions = {
	        quality: 50,
	        sourceType: sourceType,
	        saveToPhotoAlbum: false,
	        correctOrientation: true
	    };

	    this.camera.getPicture(options).then(imagePath => {
	      if (this.platform.is('android') && sourceType === this.camera.PictureSourceType.PHOTOLIBRARY) {
	          this.filePath.resolveNativePath(imagePath)
	              .then(filePath => {
	                this.startUpload(imagePath);
	              });
	      } else {
	        this.startUpload(imagePath);
	      }
	    });
	  } 
	  startUpload(imgEntry) {
	    this.image_url = imgEntry;
	   // alert(this.image_url);
	    //console.log(this.image_url);
	    this.ref.detectChanges();
	    this.file.resolveLocalFilesystemUrl(imgEntry)
	        .then(entry => {
	            ( < FileEntry > entry).file(file => this.readFile(file,imgEntry))
	        })
	        .catch(err => {
	        	this.common.presentToast('Error while reading file.','danger');
	        });
	  }
	   readFile(file: any,imgEntry) {
		    var self = this;
		    const reader = new FileReader();
		    reader.onloadend = () => {
		        const imgBlob = new Blob([reader.result], {
		            type: file.type
		        });
		        self.is_image_selected = true;
		        self.imgBlob = imgBlob;
		        self.file_name = file.name;
		        self.ref.detectChanges();
		    };
		    reader.readAsArrayBuffer(file);
		 }
	 ionViewDidEnter(){
	    this.logged_in_user_id = this.api.decryptData(localStorage.getItem('user_token'),config.ENC_SALT);
	    const frmData = new FormData();
	    frmData.append("id",  this.logged_in_user_id);    
	    this.common.presentLoading();  
	    this.api.post('get_user_setting_details', frmData,'').subscribe((result) => {
	          var res;
	          this.common.stopLoading();
	          res = result;
	          if(res.status==1){
	            this.logged_in_user_data = res.data;
	          } else{
	            this.common.presentToast('Whoops looks like something went wrong.','danger');
	          } 
	        },
	        err => {
	        });
	  }
	  uploadImage(event){
	    var self = this;
	    if (event.target.files && event.target.files[0]) {
	      var reader = new FileReader();
	      var image_file = event.target.files[0];
	      if(self.allowedMimes.indexOf(image_file.type) == -1){
	      this.common.presentToast('This format is not allowed !.','danger');
	      }
	      else{
	        self.image = image_file;
	        self.license_image_url = window.URL.createObjectURL(image_file);
	        $('.user_image1').attr('src',self.license_image_url);
			self.is_license_uploaded=true;
	     
	      }
	    }
	  }
	  update_profile(){
	  	this.is_submit = true;
	  	 if(this.errors.indexOf(this.email) >= 0  || !this.reg_exp.test(String(this.email).toLowerCase())
	  	  || this.errors.indexOf(this.first_name) >= 0
	  	  || this.errors.indexOf(this.last_name) >= 0
	  	  || this.errors.indexOf(this.profile_title) >= 0
	  	  ){
	      	return false;
		  }else{
			
		    const frmData = new FormData();

			frmData.append('first_name', this.first_name);
			frmData.append('id', this.api.decryptData(localStorage.getItem('user_token'),config.ENC_SALT));
			frmData.append('last_name', this.last_name);
			frmData.append("email",  this.email);		
			frmData.append("profile_title", this.profile_title);	
			frmData.append("company", this.company);
			frmData.append("profile_description", this.profile_description);
			if(this.is_image_selected == true)
				frmData.append('image', this.imgBlob, this.file_name); 
			//frmData.append("image", this.image);		
			
			this.common.presentLoading();
			this.api.post('update_profile', frmData,'').subscribe((result) => {
				this.common.stopLoading();
				var res;
				res = result;
				if(res.status==1){
					this.api.navCtrl.navigateRoot('/manage-profile2');
					this.common.presentToast('Profile Updated Successfully.','success');
				}else if(res.status==2){				
					this.common.presentToast('This email is already used. Try new one!','danger');
				}else{
					this.common.presentToast('Error while performing action, please try later.','danger');
				}	
			},
			err => {
			});
	    }
  	}

}
