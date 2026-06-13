import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovTransportkaApi implements ICredentialType {
        name = 'N8nDevApisetuGovTransportkaApi';

        displayName = 'Apisetu Gov Transportka API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovTransportka/apisetu-gov-transportka.svg', dark: 'file:../nodes/ApisetuGovTransportka/apisetu-gov-transportka.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/transportka/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/transportka/v3',
                        description: 'The base URL of your Apisetu Gov Transportka API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
