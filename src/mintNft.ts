import { create, mplCore } from '@metaplex-foundation/mpl-core'
import {
  createGenericFile,
  createSignerFromKeypair,
  generateSigner,
  signerIdentity,
  sol,
  type Umi,
} from '@metaplex-foundation/umi'
import { createUmi } from '@metaplex-foundation/umi-bundle-defaults'
import { irysUploader } from '@metaplex-foundation/umi-uploader-irys'
import { base58 } from '@metaplex-foundation/umi/serializers'
import fs from 'fs'
import path from 'path'




function loadKeypairFromFile(secretFilePath: string, umi: Umi){
    const secret = JSON.parse(fs.readFileSync(secretFilePath, "utf-8"));
    const secretKey = Uint8Array.from(secret)
    return umi.eddsa.createKeypairFromSecretKey(secretKey)
}


async function uploadImage(imagePath: string, umi: Umi) {
    const imageFile = fs.readFileSync(path.join(imagePath))
    const umiImageFile = createGenericFile(imageFile, 'image.png', {
    tags: [{ name: 'Content-Type', value: 'image/png' }],
  })
    console.log('Uploading Image...')
    const imageUri = await umi.uploader.upload([umiImageFile]).catch((err) => {
      throw new Error(err)
    })
    console.log('imageUri: ' + imageUri[0])
    return imageUri[0]
}

async function uploadMetadata(metadata: any, umi: Umi) {
    console.log('Uploading Metadata...')
    const metadataUri = await umi.uploader.uploadJson(metadata).catch((err) => {
      throw new Error(err)
    })
    console.log(`Metadata uri: ${metadataUri}`)
    return metadataUri
}

async function mint(name: string, metadataUri: string, umi: Umi){
    const nftSigner = generateSigner(umi)

    console.log('Creating NFT...')
    const tx = await create(umi, {
      asset: nftSigner,
      name: name,
      uri: metadataUri,
    }).sendAndConfirm(umi)

    const signature = base58.deserialize(tx.signature)[0]

    console.log('\nNFT Created')
    console.log('View Transaction on Solana Explorer')
    console.log(`https://explorer.solana.com/tx/${signature}?cluster=devnet`)
    console.log('\n')
    console.log('View NFT on Metaplex Explorer')
    console.log(`https://core.metaplex.com/explorer/${nftSigner.publicKey}?env=devnet`)
}


async function mintNft() {
  try{

    const umi = createUmi('https://api.devnet.solana.com')
            .use(mplCore())
            .use(irysUploader({
                address: 'https://devnet.irys.xyz'
            }))

    const wallet = loadKeypairFromFile("./nftuLPVQupTr1coaiWzNV2WC8gchv12SsRz5JV32jLf.json", umi)
    
    const userWalletSigner = createSignerFromKeypair(umi, wallet)

    umi.use(signerIdentity(userWalletSigner))


    // console.log('Airdropping 5 SOL to identity')
    // await umi.rpc.airdrop(userWalletSigner.publicKey, sol(5))

    const imageUri = await uploadImage("./images/squirtle.png", umi)
    
    const name = "Squirtle"
    const metadata = {
      name: name,
      description: "A small, light-blue Pokemon with an appearance similar to a turtle. With its aerodynamic shape and grooved surface",
      image: imageUri,
      attributes: [
        {
          trait_type: "Element",
          value: "Water",
        },
        {
          trait_type: "Rarity",
          value: "Common",
        },
      ],
      properties: {
        files: [
          {
            uri: imageUri,
            type: "image/png",
          },
        ],
        category: "image",
      },
    }



  const metadataUri = await uploadMetadata(metadata, umi)

  await mint(name, metadataUri, umi)
    
  } catch(err){
    console.error(`Error occured while minting nft: ${err}`)
  }
}

mintNft()



