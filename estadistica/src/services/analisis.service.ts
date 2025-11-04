import api from '@common/utils/axios';
import type { IAnalisisArticulo, IAnalisisArticuloRequest } from '@/types/analisis';

const baseUrl = 'api/estadistica';

export const analisisService = {
   

    async getAnalisisArticulos(params: IAnalisisArticuloRequest): Promise<IAnalisisArticulo[]> {
        const response = await api.post(`${baseUrl}/articulos`, params);
        return response.data;
    },

    async getAnalisisMediosDePago(params: IAnalisisArticuloRequest): Promise<IAnalisisArticulo[]> {
        const response = await api.post(`${baseUrl}/medios-de-pago`, params);
        return response.data;
    },

    async getAnalisisCompras(params: IAnalisisArticuloRequest): Promise<IAnalisisArticulo[]> {
        const response = await api.post(`${baseUrl}/compras`, params);
        return response.data;
    },

};

