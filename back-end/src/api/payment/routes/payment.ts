export default {
  routes: [
    {
      method: 'POST',
      path: '/payments/create-plan',
      handler: 'payment.createPlan',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'POST',
      path: '/payments/create-checkout-session',
      handler: 'payment.createCheckoutSession',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/payments/plan-list',
      handler: 'payment.getPlans',
      config: {
        policies: [],
        middlewares: [],
      },
    }
  ],
};
