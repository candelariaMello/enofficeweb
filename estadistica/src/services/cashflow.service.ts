import api from '@common/utils/axios';
import type { ICashflow, ICashflowRequest, ICashflowDetailRequest, ICashflowDetail } from '@/types/cashflow';

const baseUrl = 'api/cashflow';

export const cashflowService = {
   

    async getCashflow(params: ICashflowRequest): Promise<ICashflow[]> {
        const response = await api.post(`${baseUrl}/obtener`, params);
        return response.data;
    },

    async getCashflowDetails(params: ICashflowDetailRequest): Promise<ICashflowDetail[]> {
        const response = await api.post(`${baseUrl}/detalle`, params);
        return response.data;
    },

};