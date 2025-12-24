/**
 * A set of functions called "actions" for `gsa`
 */

export default {
  search: async (ctx) => {
    try {
      const gsaService = strapi.service("api::gsa.gsa")
      const result = await gsaService.search(ctx.query)
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  findOne: async (ctx) => {
    try {
      const gsaService = strapi.service("api::gsa.gsa")
      const { id } = ctx.params
      const result = await gsaService.findOne(id)
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  GetDescription: async (ctx) => {
    try {
      const gsaService = strapi.service("api::gsa.gsa")
      const { link } = ctx.query
      const result = await gsaService.getDescription(link)
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  GetTopContractors: async (ctx) => {
    try {
      const gsaService = strapi.service("api::gsa.gsa")
      const result = await gsaService.getTopContractors()
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  GetSimilarOpportunities: async (ctx) => {
    try {
      const { naicsCode } = ctx.query
      const gsaService = strapi.service("api::gsa.gsa")
      const result = await gsaService.getSimilarOpportunities(naicsCode)
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  GetAwardedContracts: async (ctx) => {
    try {
      const { naicsCodes } = ctx.query
      const gsaService = strapi.service("api::gsa.gsa")
      const result = await gsaService.getAwardedContracts(naicsCodes)
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  GetSubContractors: async (ctx) => {
    try {
      const { naicsCode } = ctx.query
      const gsaService = strapi.service("api::gsa.gsa")
      const result = await gsaService.getSubContractors(naicsCode)
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  GetSalesInMillions: async (ctx) => {
    try {
      const { naicsCodes } = ctx.query
      const gsaService = strapi.service("api::gsa.gsa")
      const result = await gsaService.getSalesInMillions(naicsCodes)
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  GetCompetitorAnalysis: async (ctx) => {
    try {
      const { naicsCodes } = ctx.query
      const gsaService = strapi.service("api::gsa.gsa")
      const result = await gsaService.getCompetitorAnalysis(naicsCodes)
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  GetBidSuccessRate: async (ctx) => {
    try {
      const { naicsCodes } = ctx.query
      const gsaService = strapi.service("api::gsa.gsa")
      const result = await gsaService.getBidSuccessRate(naicsCodes)
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  },
  GetPastPerformanceBenchmarks: async (ctx) => {
    try {
      const { naicsCodes } = ctx.query
      const gsaService = strapi.service("api::gsa.gsa")
      const result = await gsaService.getPastPerformanceBenchmarks(naicsCodes)
      ctx.send(result)
    } catch (error) {
      ctx.send({
        error
      }, 500)
    }
  }
}