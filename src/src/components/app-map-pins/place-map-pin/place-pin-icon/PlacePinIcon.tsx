import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined';
import AttractionsIcon from '@mui/icons-material/Attractions';
import AttractionsOutlinedIcon from '@mui/icons-material/AttractionsOutlined';
import CastleOutlinedIcon from '@mui/icons-material/CastleOutlined';
import ChurchOutlinedIcon from '@mui/icons-material/ChurchOutlined';
import FortOutlinedIcon from '@mui/icons-material/FortOutlined';
import LandscapeIcon from '@mui/icons-material/Landscape';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import MuseumIcon from '@mui/icons-material/Museum';
import MuseumOutlinedIcon from '@mui/icons-material/MuseumOutlined';
import ParkOutlinedIcon from '@mui/icons-material/ParkOutlined';
import PetsOutlinedIcon from '@mui/icons-material/PetsOutlined';
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined';
import StadiumOutlinedIcon from '@mui/icons-material/StadiumOutlined';
import TheaterComedyOutlinedIcon from '@mui/icons-material/TheaterComedyOutlined';
import { PlaceCategories } from '../../../../types/enums/PlaceCategories';
import { PlaceTypes } from '../../../../types/enums/PlaceTypes';
import type { PlacePinIconProps } from './types';

function PlacePinIcon({ place, ...props }: PlacePinIconProps) {
  if (place.category === PlaceCategories.History) {
    return <FortOutlinedIcon {...props} />;
  }

  if (place.category === PlaceCategories.Castle) {
    return <CastleOutlinedIcon {...props} />;
  }

  if (place.category === PlaceCategories.Worship) {
    return <ChurchOutlinedIcon {...props} />;
  }

  if (place.category === PlaceCategories.Museum) {
    return <MuseumOutlinedIcon {...props} />;
  }

  if (place.category === PlaceCategories.Plaza) {
    return <PlaceOutlinedIcon {...props} />;
  }

  if (place.category === PlaceCategories.Park) {
    return <ParkOutlinedIcon {...props} />;
  }

  if (place.category === PlaceCategories.Architecture) {
    return <AccountBalanceOutlinedIcon {...props} />;
  }

  if (place.category === PlaceCategories.AmusementPark) {
    return <AttractionsOutlinedIcon {...props} />;
  }

  if (place.category === PlaceCategories.Arenas) {
    return <StadiumOutlinedIcon {...props} />;
  }

  if (place.category === PlaceCategories.PerformingArt) {
    return <TheaterComedyOutlinedIcon {...props} />;
  }

  if (place.category === PlaceCategories.Animals) {
    return <PetsOutlinedIcon {...props} />;
  }

  return (
    <>
      {place.type === PlaceTypes.Culture && <MuseumIcon />}
      {place.type === PlaceTypes.Nature && <LandscapeIcon />}
      {place.type === PlaceTypes.Urban && <LocationCityIcon />}
      {place.type === PlaceTypes.Leisure && <AttractionsIcon />}
      {place.type === PlaceTypes.None && <PlaceOutlinedIcon />}
    </>
  );
}

export default PlacePinIcon;
