# Encryption

> **Note:** encryption is in alpha testing currently.

The Entropy Grid Generator provides users with the ability to encrypt, and then decrypt, their entropy grids inside the tool.

As with the Deterministic Grids feature, encryption is designed for particular groups of users who may find it valuable. For example, those who plan
to store their entropy grids in digital format and who want an additional level of security protection beyond their own measures to secure their digital files.

## Encrypting files

To encrypt your Entropy Grid, you need to create and remember a security passphrase and then drag and drop your Entropy Grid into the box. Alternatively, you can click in the box to select the file from your file system.

![encryption](/encryption.png)

<caption>Once you have created a secure passphrase, you will be able to drop your Border Wallet into the encryption box</caption>

## Decrypting files

To decrypt your Entropy Grid, you perform exactly the same step, except that instead of loading your Entropy Grid into the box (once you have entered your chosen passphrase), you load the encrypted version of your Entropy Grid into it. After a short amount of processing time, your Entropy Grid will be decrytped and available in your downloads folder or in a separate tab in your browser (depending on your browser settings).

> You **MUST** test that you are able to decrypt your Entropy Grid using the same passphrase before relying on this alpha-stage feature.

## Encrypted file format (version 2)

From version 1.0.6, encrypted grids are written in an updated file format (version 2). The encryption itself is unchanged in strength - it still uses PBKDF2 key derivation and AES-GCM. What is new is that the file's own details, such as the original filename and type, are now cryptographically bound to the encrypted content, so any tampering with them is detected when you decrypt. The restored filename is also sanitised before it is saved.

### Opening older backups

Files encrypted with earlier versions (version 1) still open normally in 1.0.6 and later. You do not need to re-encrypt anything.

> **IMPORTANT:** A file encrypted with 1.0.6 or later needs 1.0.6 or later to open again. If you keep pinned offline copies of the Entropy Grid Generator, keep a copy of this version alongside your encrypted backups so you can always decrypt them.
