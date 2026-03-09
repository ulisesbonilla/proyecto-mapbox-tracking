import { Component } from '@angular/core';

@Component({
  selector: 'app-map',
  standalone: true,
  templateUrl: './map.html'
})
export class MapComponent {

  mapboxToken = 'TU_TOKEN_MAPBOX';

  lat = 14.0723;
  lng = -87.1921;

  showMessage(){
    alert("Has presionado el marcador");
  }

}