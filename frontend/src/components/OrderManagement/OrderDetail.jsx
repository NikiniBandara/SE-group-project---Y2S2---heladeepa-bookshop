import React, { useState } from 'react';
import { updateOrderStatus } from '../../api/orderApi';

const OrderDetail = ({ order }) => {
  const [status, setStatus] = useState(order.status);

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    updateOrderStatus(order.orderId, newStatus);
  };

  return (
    <div className="mt-6 p-4 border rounded">
      <h2 className="text-xl font-bold mb-4">Order Details - {order.orderId}</h2>
      <p><strong>Customer:</strong> {order.user.name}</p>
      <p><strong>Status:</strong> {status}</p>
      <p><strong>Total Amount:</strong> {order.amount}</p>

      <h3 className="font-bold mt-4">Products:</h3>
      <ul>
        {order.orderProducts.map((orderProduct) => (
          <li key={orderProduct.id}>
            {orderProduct.product.productName} - {orderProduct.quantity} x {orderProduct.price}
          </li>
        ))}
      </ul>

      <div className="mt-4">
        <button
          className="bg-blue-500 text-white px-4 py-2 mr-2"
          onClick={() => handleStatusChange('Shipped')}
        >
          Mark as Shipped
        </button>
        <button
          className="bg-green-500 text-white px-4 py-2 mr-2"
          onClick={() => handleStatusChange('Delivered')}
        >
          Mark as Delivered
        </button>
        <button
          className="bg-red-500 text-white px-4 py-2"
          onClick={() => handleStatusChange('Cancelled')}
        >
          Cancel Order
        </button>
      </div>
    </div>
  );
};

export default OrderDetail;
