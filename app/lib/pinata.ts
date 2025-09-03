interface PinataConfig {
  apiKey: string;
  secretKey: string;
}

interface PinataResponse {
  IpfsHash: string;
  PinSize: number;
  Timestamp: string;
}

class PinataService {
  private config: PinataConfig;

  constructor() {
    this.config = {
      apiKey: process.env.PINATA_API_KEY || '',
      secretKey: process.env.PINATA_SECRET_KEY || '',
    };
  }

  async uploadFile(file: File, metadata?: any): Promise<PinataResponse> {
    const formData = new FormData();
    formData.append('file', file);

    if (metadata) {
      formData.append('pinataMetadata', JSON.stringify({
        name: file.name,
        keyvalues: metadata,
      }));
    }

    const response = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
      method: 'POST',
      headers: {
        'pinata_api_key': this.config.apiKey,
        'pinata_secret_api_key': this.config.secretKey,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Pinata upload failed: ${response.statusText}`);
    }

    return await response.json();
  }

  async uploadJSON(jsonData: any, name: string): Promise<PinataResponse> {
    const response = await fetch('https://api.pinata.cloud/pinning/pinJSONToIPFS', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'pinata_api_key': this.config.apiKey,
        'pinata_secret_api_key': this.config.secretKey,
      },
      body: JSON.stringify({
        pinataContent: jsonData,
        pinataMetadata: {
          name,
        },
      }),
    });

    if (!response.ok) {
      throw new Error(`Pinata JSON upload failed: ${response.statusText}`);
    }

    return await response.json();
  }

  async unpinFile(hashToUnpin: string): Promise<void> {
    const response = await fetch(`https://api.pinata.cloud/pinning/unpin/${hashToUnpin}`, {
      method: 'DELETE',
      headers: {
        'pinata_api_key': this.config.apiKey,
        'pinata_secret_api_key': this.config.secretKey,
      },
    });

    if (!response.ok) {
      throw new Error(`Pinata unpin failed: ${response.statusText}`);
    }
  }

  getGatewayUrl(ipfsHash: string): string {
    return `https://gateway.pinata.cloud/ipfs/${ipfsHash}`;
  }
}

export const pinata = new PinataService();

// Helper functions for RemixFlow
export async function uploadRemixAudio(audioFile: File, projectId: string) {
  try {
    const metadata = {
      projectId,
      type: 'remix_audio',
      uploadedAt: new Date().toISOString(),
    };

    const result = await pinata.uploadFile(audioFile, metadata);
    return {
      ipfsHash: result.IpfsHash,
      url: pinata.getGatewayUrl(result.IpfsHash),
      size: result.PinSize,
    };
  } catch (error) {
    console.error('Failed to upload remix audio:', error);
    throw error;
  }
}

export async function uploadProjectMetadata(projectData: any) {
  try {
    const result = await pinata.uploadJSON(projectData, `remix_project_${projectData.projectId}`);
    return {
      ipfsHash: result.IpfsHash,
      url: pinata.getGatewayUrl(result.IpfsHash),
    };
  } catch (error) {
    console.error('Failed to upload project metadata:', error);
    throw error;
  }
}

export async function uploadStemData(stemsData: any[], projectId: string) {
  try {
    const stemMetadata = {
      projectId,
      stems: stemsData,
      generatedAt: new Date().toISOString(),
      version: '1.0',
    };

    const result = await pinata.uploadJSON(stemMetadata, `stems_${projectId}`);
    return {
      ipfsHash: result.IpfsHash,
      url: pinata.getGatewayUrl(result.IpfsHash),
    };
  } catch (error) {
    console.error('Failed to upload stem data:', error);
    throw error;
  }
}
