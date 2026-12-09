import { Injectable } from "@angular/core";
import "rxjs/add/operator/map";
import "rxjs/add/operator/catch";
import { Observable } from "rxjs/Observable";
import {
  ToastController,
  ActionSheetController,
  NavController,
} from "@ionic/angular";
import { config } from "../../config";

import "rxjs/add/operator/map";
import { map } from "rxjs/operators";
import { HttpHeaders, HttpClient } from "@angular/common/http";
import * as CryptoJS from "crypto-js";

@Injectable({
  providedIn: "root",
})
export class ApiService {
  url: any = config.API_URL;
  sorting: any = "mostrecent";

  constructor(
    private HttpClient: HttpClient,
    public actionSheetController: ActionSheetController,
    public navCtrl: NavController
  ) {}

  post(endpoint, data, headers) {
    return this.HttpClient.post(this.url + endpoint, data).map(
      (responseData) => {
        return responseData;
      },
      (error) => {
        console.log(error);
      }
    );
  }
  // get_social_connect() {
  //   console.log(this.url + "social_connect_detail");

  //   return this.HttpClient.get(this.url + "social_connect_detail").map(
  //     (responseData) => {
  //       return responseData;
  //     },
  //     (error) => {
  //       console.log(error);
  //     }
  //   );
  // }
  encryptData(data, salt) {
    try {
      var enc = CryptoJS.AES.encrypt(JSON.stringify(data), salt).toString();
      enc = enc
        .split("+")
        .join("xMl3Jk")
        .split("/")
        .join("Por21Ld")
        .split("=")
        .join("Ml32");
      return enc;
    } catch (e) {
      return 0;
    }
  }
  decryptData(data, salt) {
    try {
      data = data
        .split("xMl3Jk")
        .join("+")
        .split("Por21Ld")
        .join("/")
        .split("Ml32")
        .join("=");
      const bytes = CryptoJS.AES.decrypt(data, salt);
      if (bytes.toString()) {
        const dec = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
        return dec;
      }
      return data;
    } catch (e) {
      return 0;
    }
  }
}
