require("dotenv").config();

const amqp = require("amqplib");
const PlaylistsService = require("./services/PlaylistsService");
const MailSender = require("./utils/MailSender");

const init = async () => {
  const playlistsService = new PlaylistsService();
  const mailSender = new MailSender();

  const connection = await amqp.connect(process.env.RABBITMQ_SERVER);
  const channel = await connection.createChannel();

  await channel.assertQueue("export:playlist", {
    durable: true,
  });

  channel.consume("export:playlist", async (message) => {
    try {
      const { playlistId, targetEmail } = JSON.parse(
        message.content.toString()
      );

      console.log(`Processing export request for playlist: ${playlistId}`);

      // Get playlist data
      const playlist = await playlistsService.getPlaylistWithSongs(playlistId);

      // Send email
      const result = await mailSender.sendEmail(
        targetEmail,
        JSON.stringify(playlist)
      );

      console.log(`Email sent successfully: ${result}`);

      channel.ack(message);
    } catch (error) {
      console.error("Error processing message:", error);
      channel.nack(message, false, false);
    }
  });

  console.log("Consumer is running and waiting for messages...");
};

init().catch(console.error);
