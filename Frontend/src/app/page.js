'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { ToastContainer } from 'react-toastify';

const AuthForm = dynamic(() => import('../components/AuthForm'), {
  ssr: false
});


export default function Home() {
  return (
    <>
    <AuthForm/>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        toastClassName="backdrop-blur-sm"
        style={{
          fontSize: '14px',
        }}
      />
    </>
  );
}
