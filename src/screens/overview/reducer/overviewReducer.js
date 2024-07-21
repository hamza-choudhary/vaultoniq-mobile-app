import {INTAKE} from '@actionTypes';

export const initialState = {
  condition: 0,
  drive_status: null,
  exterior_image: {id: '', url: ''},
  exterior_color: '',
  exterior_paint_code: '',
  exterior_trim_code: '',
  fuel_reserve: 0,
  interior_image: {},
  interior_color: '',
  interior_prod_date: null,
  license_image: {id: '', url: ''},
  license_expiry: null,
  license_plate: '',
  license_state: '',
  odometer_image: {id: '', url: ''},
  odometer_mileage: '',
  damaged_areas: [],
};

export function intakeReducer(state, action) {
  switch (action.type) {
    case INTAKE.CONDITION:
      return {...state, condition: action.payload};
    case INTAKE.DRIVE_STATUS:
      return {...state, drive_status: action.payload};
    case INTAKE.EXTERIOR_IMAGE:
      if (action.payload?.id) {
        return {...state, exterior_image: action.payload};
      }
      return {
        ...state,
        exterior_image: {...state.exterior_image, url: action.payload},
      };
    case INTAKE.EXTERIOR_COLOR:
      return {...state, exterior_color: action.payload};
    case INTAKE.EXTERIOR_PAINT_CODE:
      return {...state, exterior_paint_code: action.payload};
    case INTAKE.EXTERIOR_TRIM_CODE:
      return {...state, exterior_trim_code: action.payload};
    case INTAKE.FUEL_RESERVE:
      return {...state, fuel_reserve: action.payload};
    case INTAKE.INTERIOR_IMAGE:
      if (action.payload?.id) {
        return {...state, interior_image: action.payload};
      }
      return {
        ...state,
        interior_image: {...state.interior_image, url: action.payload},
      };
    case INTAKE.INTERIOR_COLOR:
      return {...state, interior_color: action.payload};
    case INTAKE.INTERIOR_PROD_DATE:
      return {...state, interior_prod_date: action.payload};
    case INTAKE.LICENSE_IMAGE:
      if (action.payload?.id) {
        return {...state, license_image: action.payload};
      }
      return {
        ...state,
        license_image: {...state.license_image, url: action.payload},
      };
    case INTAKE.LICENSE_EXPIRY:
      return {...state, license_expiry: action.payload};
    case INTAKE.LICENSE_PLATE:
      return {...state, license_plate: action.payload};
    case INTAKE.LICENSE_STATE:
      return {...state, license_state: action.payload};
    case INTAKE.ODOMETER_IMAGE:
      if (action.payload?.id) {
        return {...state, odometer_image: action.payload};
      }
      return {
        ...state,
        odometer_image: {...state.odometer_image, url: action.payload},
      };
    case INTAKE.ODOMETER_MILEAGE:
      return {...state, odometer_mileage: action.payload};
    case INTAKE.ADD_DAMAGED_AREA:
      return {
        ...state,
        damaged_areas: [...state.damaged_areas, action.payload],
      };

    case INTAKE.UPDATE_DAMAGED_AREA:
      return {
        ...state,
        damaged_areas: state.damaged_areas.map(area =>
          area.id === action.payload.id ? {...area, ...action.payload} : area,
        ),
      };

    case INTAKE.DELETE_DAMAGED_AREA:
      return {
        ...state,
        damaged_areas: state.damaged_areas.filter(
          area => area.id !== action.payload,
        ),
      };
    case INTAKE.DELETE_PREV_PICTURES:
      const deletedIds = [...action.payload];
      return {
        ...state,
        exterior_image: deletedIds.includes(state.exterior_image.id)
          ? {...state.exterior_image, id: ''}
          : state.exterior_image,
        license_image: deletedIds.includes(state.license_image.id)
          ? {...state.license_image, id: ''}
          : state.license_image,
        odometer_image: deletedIds.includes(state.odometer_image.id)
          ? {...state.odometer_image, id: ''}
          : state.odometer_image,
        interior_image: deletedIds.includes(state.interior_image.id)
          ? {...state.interior_image, id: ''}
          : state.interior_image,
      };
    case INTAKE.UPDATE_ALL:
      const updatedDamagedAreas = [
        {
          id: 1,
          name:
            action.payload.damaged_areas?.find(area => area.id === 1)?.name ||
            '',
          area_no:
            action.payload.damaged_areas?.find(area => area.id === 1)
              ?.area_no || '',
        },
        {
          id: 2,
          name:
            action.payload.damaged_areas?.find(area => area.id === 2)?.name ||
            '',
          area_no:
            action.payload.damaged_areas?.find(area => area.id === 2)
              ?.area_no || '',
        },
        //? we only want 1st 12 ids in sorted order
        ...action.payload.damaged_areas
          .sort((a, b) => a.id - b.id)
          .filter(item => {
            const areaNo = Number(item.area_no);
            const name = Number(item.name);
            return (
              item.id !== 1 &&
              item.id !== 2 &&
              !isNaN(areaNo) &&
              !isNaN(name) &&
              item.area_no !== '' &&
              item.name !== ''
            );
          })
          .slice(0, 12),
      ];
      return {...state, ...action.payload, damaged_areas: updatedDamagedAreas};
  }
}
