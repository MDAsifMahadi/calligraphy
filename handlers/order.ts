import axios from 'axios';

const sendOrder = async (orderPayload: any) => {
    try {
        await axios.post('cls.up.railway.app/api/order', orderPayload);
    } catch (error) {
        console.error( error);
    }
};

export default sendOrder;