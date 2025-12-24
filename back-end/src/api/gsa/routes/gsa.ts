export default {
  routes: [
    {
      method: 'GET',
      path: '/gsa/search',
      handler: 'gsa.search',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/gsa/search/description',
      handler: 'gsa.GetDescription',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/gsa/search/:id',
      handler: 'gsa.findOne',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/gsa/top-contractors',
      handler: 'gsa.GetTopContractors',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/gsa/similar-opportunities',
      handler: 'gsa.GetSimilarOpportunities',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/gsa/awarded-contracts',
      handler: 'gsa.GetAwardedContracts',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/gsa/sub-contractors',
      handler: 'gsa.GetSubContractors',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/gsa/sales-in-millions',
      handler: 'gsa.GetSalesInMillions',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/gsa/competitor-analysis',
      handler: 'gsa.GetCompetitorAnalysis',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/gsa/bid-success-rate',
      handler: 'gsa.GetBidSuccessRate',
      config: {
        policies: [],
        middlewares: [],
      },
    },
    {
      method: 'GET',
      path: '/gsa/past-performance-benchmarks',
      handler: 'gsa.GetPastPerformanceBenchmarks',
      config: {
        policies: [],
        middlewares: [],
      },
    }
  ],
};
