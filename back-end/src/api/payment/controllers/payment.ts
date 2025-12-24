
export default {
  createPlan: async (ctx) => {
    try {
      const { planId } = ctx.request.body
      const paymentService = await strapi.service('api::payment.payment')
      const email = ctx.state.user.email
      const customers = await paymentService.searchCustomer(email)
      let customerId: string;
      if (customers.data.length > 0) {
        customerId = customers.data[0].id
      } else {
        const customer = await paymentService.createCustomer(email)
        customerId = customer.id
      }
      const subscription = await paymentService.createSubscription(customerId, planId)
      ctx.send({ subscription })
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  async createCheckoutSession(ctx) {
    try {
      const { planId } = ctx.request.body;
      const { user } = ctx.state;

      if (!planId) return ctx.badRequest("Plan ID is required");
      if (!user?.email) return ctx.unauthorized("User not authenticated");

      const paymentService = strapi.service('api::payment.payment');

      const session = await paymentService.createCheckoutSession({
        planId,
        email: user.email,
        userId: user.id
      });

      ctx.send({
        data: {
          clientSecret: session.clientSecret
        }
      });

    } catch (error) {
      ctx.send({
        error: {
          message: error.message || "Payment failed",
          details: error.details
        }
      }, 500);
    }

  },

  getPlans: async (ctx) => {
    try {
      const plans = await strapi.service('api::payment.payment').getPlans()
      ctx.send({ plans })
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
};