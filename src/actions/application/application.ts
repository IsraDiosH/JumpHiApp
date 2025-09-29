import {jumpHiApi} from '../../configs/http/jumpHiApi';
import {PeriodLeaderboard} from '../../infrastructure/interfaces/components/leaderbord/Leaderborad';
import {CategoryWithPlans} from '../../infrastructure/interfaces/https/leaderboard';
import {
  ResponseGetAvatarList,
  ResponseGetBannerCarrousel,
  ResponseGetKick,
  ResponseGetKicks,
  ResponseGetLeaderboard,
  ResponseGetMedia,
  ResponseGetSectionedCategories,
} from '../../infrastructure/interfaces/https/responses';


export const getAvatarList = async (): Promise<ResponseGetAvatarList> => {
  try {
    const response = await jumpHiApi.get('/public/avatars');

    return {
      data: response.data,
      status: response.status,
    };
  } catch (error: any) {
    if (error.response) {
      return {
        error: error.response.data,
        status: error.response.status,
      };
    } else {
      return {
        error: 'error de red o servidor fuera de linea',
        status: 0,
      };
    }
  }
};

export const getBannerCarrousel =
  async (): Promise<ResponseGetBannerCarrousel> => {
    try {
      const response = await jumpHiApi.get('/public/banners');
      return {
        data: response.data,
        status: response.status,
      };
    } catch (error: any) {
      if (error.response) {
        return {
          error: error.response.data,
          status: error.response.status,
        };
      } else {
        return {
          error: 'error de red o servidor fuera de linea',
          status: 0,
        };
      }
    }
  };

export const getLeaderboard = async (
  period: PeriodLeaderboard,
): Promise<ResponseGetLeaderboard> => {
  try {
    const response = await jumpHiApi.get(`/public/leaderboard/${period}`);
    return {
      data: response.data,
      status: response.status,
    };
  } catch (error: any) {
    if (error.response) {
      return {
        error: error.response.data,
        status: error.response.status,
      };
    } else {
      return {
        error: 'error de red o servidor fuera de linea',
        status: 0,
      };
    }
  }
};

// export const getSectionedCategories =
//   async (): Promise<ResponseGetSectionedCategories> => {
export const getCategoryById = async (id: string): Promise<ResponseGetCategoryPopulatity> => {
    try {
        const response = await jumpHiApi.get<CategoryPopulatity>(`/users/category/${id}`);

        return {
            data: response.data,
            status: response.status
        };

    } catch (error: any) {
        if (error.response) {
            return {
                error: error.response.data,
                status: error.response.status
            }
        } else {
            return {
                error: 'error de red o servidor fuera de linea',
                status: 0
            }
        }
    }
}

export const getSectionedCategories = async (): Promise<ResponseGetSectionedCategories> => {
    try {
    //   const response = await jumpHiApi.get<Array<CategoryWithPlans>>(
    //     '/public/categories',
    //   );
        const response = await jumpHiApi.get<Array<CategoryWithPlans>>('/users/categories');

      return {
        data: response.data,
        status: response.status,
      };
    } catch (error: any) {
      if (error.response) {
        return {
          error: error.response.data,
          status: error.response.status,
        };
      } else {
        return {
          error: 'error de red o servidor fuera de linea',
          status: 0,
        };
      }
    }
  };

export const getKicks = async (): Promise<ResponseGetKicks> => {
  try {
    const response = await jumpHiApi.get('/users/shop/products');
    return {
      data: response.data,
      status: response.status,
    };
  } catch (error: any) {
    if (error.response) {
      return {
        error: error.response.data,
        status: error.response.status,
      };
    } else {
      return {
        error: 'error de red o servidor fuera de linea',
        status: 0,
      };
    }
  }
};

export const getKick = async (id: string): Promise<ResponseGetKick> => {
  try {
    const response = await jumpHiApi.get(`/users/shop/products/${id}`);
    return {
      data: response.data,
      status: response.status,
    };
  } catch (error: any) {
    if (error.response) {
      return {
        error: error.response.data,
        status: error.response.status,
      };
    } else {
      return {
        error: 'error de red o servidor fuera de linea',
        status: 0,
      };
    }
  }
};

export const getMedia = async (): Promise<ResponseGetMedia> => {
  try {
    const response = await jumpHiApi.get('/users/media');
    return {
      data: response.data,
      status: response.status,
    };
  } catch (error: any) {
    if (error.response) {
      return {
        error: error.response.data,
        status: error.response.status,
      };
    } else {
      return {
        error: 'error de red o servidor fuera de linea',
        status: 0,
      };
    }
  }
};



export const createOpenAppRegistry = async (): Promise<boolean> => {
    try {
        const response = await jumpHiApi.post('/users/openapp');
        return true
    } catch (error: any) {
        if (error.response) {
            return false
        } else {
            return false
        }
    }
}

export const createPlanHistory = async (idPlan: string): Promise<boolean> => {
    try {
        const response = await jumpHiApi.post('/users/history-plan', { idPlan });
        return true
    } catch (error: any) {
        if (error.response) {
            return false
        } else {
            return false
        }
    }
}