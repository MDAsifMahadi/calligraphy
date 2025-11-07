import axios from 'axios';

const sendOrder = async (orderPayload: any) => {
    try {
        const res = await axios.post(/*'cls.up.railway.app/api/order'*/ "http://localhost:4000/api/order", orderPayload);
        if (res.status === 201) {
            alert(res.data.message);
        } else {
            alert('Failed to place order. Please try again.');
        }
    } catch (error) {
        console.error(error);
        alert('Failed to place order. Please try again.');
    }
};

export default sendOrder;