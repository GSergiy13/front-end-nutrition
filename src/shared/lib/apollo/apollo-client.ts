import { IS_CLIENT } from '@/shared/constants/app.constants'
import { ApolloClient, ApolloLink, InMemoryCache } from '@apollo/client'
import { httLink } from './links/apollo-http.link'

const clientApolloClient = new ApolloClient({
	link: ApolloLink.from([httLink]),
	cache: new InMemoryCache(),
	devtools: {
		enabled: true,
	},
})

export const simpleApolloClient = new ApolloClient({
	link: httLink,
	cache: new InMemoryCache(),
	devtools: {
		enabled: true,
	},
})

const serverApolloClient = new ApolloClient({
	link: ApolloLink.from([httLink]),
	cache: new InMemoryCache(),
	devtools: {
		enabled: true,
	},
	ssrMode: true,
	defaultOptions: {
		query: {
			fetchPolicy: 'no-cache',
		},
	},
})

export function getApolloClient() {
	return IS_CLIENT ? clientApolloClient : serverApolloClient
}
